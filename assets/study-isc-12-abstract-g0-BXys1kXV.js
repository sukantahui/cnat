import{b as a,j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as s,T as n}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=[{question:"What is abstraction in object-oriented programming?",shortAnswer:"Abstraction hides implementation details and shows only essential features.",explanation:"It's a fundamental OOP concept that reduces complexity by focusing on 'what' an object does rather than 'how' it does it. Achieved via abstract classes and interfaces.",hint:"Think of a TV remote - you press buttons without knowing the internal circuits.",level:"basic",codeExample:"abstract class Vehicle { abstract void start(); }"},{question:"How is abstraction different from encapsulation?",shortAnswer:"Abstraction hides complexity (design level), encapsulation hides data (implementation level).",explanation:"Abstraction provides a simplified interface to a complex system. Encapsulation bundles data and methods together and restricts direct access to some components.",hint:"Abstraction = 'what you see', Encapsulation = 'how you protect'.",level:"intermediate",codeExample:`// Abstraction: interface Vehicle { void move(); }
// Encapsulation: private int speed; public void setSpeed(int s) { if(s>0) speed=s; }`},{question:"Can we instantiate an abstract class in Java?",shortAnswer:"No, abstract classes cannot be instantiated directly.",explanation:"Abstract classes are incomplete (they may have abstract methods without bodies). You must create a concrete subclass that implements all abstract methods.",hint:"Think of 'Animal' - you can't create an 'Animal' object, but you can create a 'Dog' or 'Cat'.",level:"basic",codeExample:`abstract class Animal {}
// Animal a = new Animal(); // ERROR
class Dog extends Animal {}
Dog d = new Dog(); // OK`},{question:"What is the purpose of an abstract method?",shortAnswer:"To declare a method signature without implementation, forcing subclasses to provide their own version.",explanation:"Abstract methods define a contract. They ensure that every subclass will have that behavior, but each subclass can implement it differently.",hint:"A 'makeSound()' method for Animal - Dog barks, Cat meows.",level:"basic",codeExample:"abstract void makeSound(); // no body"},{question:"Can an abstract class have constructors?",shortAnswer:"Yes, abstract classes can have constructors, and they are called when a concrete subclass is instantiated.",explanation:"Constructors in abstract classes are used to initialize common state. They cannot be used to instantiate the abstract class directly but are invoked via super() from subclasses.",hint:"The abstract class constructor runs first, then the subclass constructor.",level:"intermediate",codeExample:`abstract class Base { Base() { System.out.println("Base"); } }
class Derived extends Base { Derived() { super(); } }`},{question:"When should you use an abstract class instead of an interface (prior to Java 8)?",shortAnswer:"Use abstract class when you need to share code (concrete methods) among closely related classes.",explanation:"Abstract classes can have state (fields) and implemented methods. Interfaces were pure contracts. With default methods, the line blurs, but abstract classes still allow instance variables.",hint:"If you want a template with some default behavior, choose abstract class.",level:"intermediate",codeExample:"abstract class FileProcessor { void log(String msg) {...} abstract void process(); }"},{question:"What happens if a subclass does not implement all abstract methods of its parent abstract class?",shortAnswer:"The subclass must also be declared abstract.",explanation:"Java enforces that any concrete class must implement all inherited abstract methods. If not, the class remains abstract and cannot be instantiated.",hint:"The compiler will give an error unless you add 'abstract' to the subclass.",level:"basic",codeExample:`abstract class A { abstract void m(); }
class B extends A { } // ERROR
abstract class C extends A { } // OK`},{question:"Can an abstract class be final?",shortAnswer:"No, an abstract class cannot be final because final prevents inheritance, and abstract requires inheritance.",explanation:"The two modifiers are contradictory. A final class cannot be extended, but an abstract class is meant to be extended.",hint:"Illegal combination: 'abstract final' results in a compile-time error.",level:"intermediate",codeExample:"// abstract final class X {} // COMPILE ERROR"},{question:"How does abstraction improve code maintainability?",shortAnswer:"By separating interface from implementation, changes to internals don't affect code that depends on the abstraction.",explanation:"When you rely on an abstract type, you can swap concrete implementations without modifying client code. This reduces ripple effects.",hint:"If you change how a 'PaymentProcessor' works, the shopping cart code doesn't break.",level:"expert",codeExample:`// Client depends on interface PaymentProcessor
processor.process(amount);
// Later you can change to PayPalProcessor without touching client.`},{question:"What is the 'abstraction leak' problem?",shortAnswer:"When an abstraction accidentally exposes implementation details, forcing clients to know about internals.",explanation:"Example: a method called 'getFileSize()' that throws 'FileNotFoundException' leaks that files are involved. Better to catch and wrap into an abstraction-appropriate exception.",hint:"If you see a stack trace that mentions 'SQLException' from a 'UserRepository' abstraction, that's a leak.",level:"expert",codeExample:`// Leaky: public void load() throws SQLException;
// Better: public void load() throws DataAccessException;`},{question:"What is the difference between abstract class and concrete class?",shortAnswer:"Concrete classes can be instantiated and have all methods implemented; abstract classes cannot be instantiated and may have abstract methods.",explanation:"Concrete classes provide full implementation. Abstract classes act as blueprints that define common behavior and force subclasses to provide specific implementations.",hint:"Concrete = ready-to-use object; Abstract = template.",level:"basic",codeExample:`abstract class Vehicle {} // cannot new
class Car extends Vehicle {} // concrete, can new`},{question:"Can an abstract class implement an interface?",shortAnswer:"Yes, an abstract class can implement an interface, and it may choose to implement some or none of the interface's methods.",explanation:"This allows you to provide default implementations for some methods while leaving others abstract for subclasses.",hint:"Useful for adapter classes where you only need to override a few methods.",level:"intermediate",codeExample:`interface Drawable { void draw(); void resize(); }
abstract class Shape implements Drawable { public void resize() {...} } // draw() remains abstract`},{question:"How does abstraction support dependency inversion (DIP)?",shortAnswer:"DIP states that high-level modules should depend on abstractions, not concretions. Abstraction enables that by providing stable interfaces.",explanation:"By coding to interfaces/abstract classes, you decouple modules, making the system more flexible and testable.",hint:"Your service layer should depend on 'PaymentGateway' interface, not 'StripePaymentGateway' directly.",level:"expert",codeExample:`class OrderService {
  private PaymentProcessor processor; // abstraction
  OrderService(PaymentProcessor p) { this.processor = p; }
}`},{question:"Can we have a static method in an abstract class?",shortAnswer:"Yes, abstract classes can have static methods. They belong to the class, not instances, and can be called without a subclass instance.",explanation:"Static methods are not inherited (they are hidden), but they are accessible via the abstract class name. They cannot be abstract because abstract implies overriding.",hint:"Useful for factory methods that return appropriate subclasses.",level:"intermediate",codeExample:`abstract class Database {
  static Database getConnection(String type) { ... }
}`},{question:"What is the purpose of 'abstract' keyword on a class that has no abstract methods?",shortAnswer:"To prevent instantiation of the class, even though it is fully implemented.",explanation:"Sometimes you want a class to serve only as a base class (like a utility of common code) and not be instantiated on its own.",hint:"It signals 'this class is meant to be extended, not used directly'.",level:"intermediate",codeExample:`abstract class BaseLogger {
  void log(String msg) { System.out.println(msg); }
}
// BaseLogger b = new BaseLogger(); // ERROR`},{question:"How does abstraction relate to 'information hiding'?",shortAnswer:"Abstraction is about providing a simple interface; information hiding is about concealing implementation details. They work together.",explanation:"Abstraction decides what to expose, information hiding decides what to hide. Both reduce complexity and increase safety.",hint:"Public methods = abstraction; private fields/methods = information hiding.",level:"expert",codeExample:`class Bank {
  public void withdraw(double amt) { ... } // abstraction
  private void audit() { ... } // hidden
}`},{question:"What are the advantages of using abstraction in large projects?",shortAnswer:"It reduces complexity, improves reusability, eases maintenance, and allows parallel development.",explanation:"Teams can work on different concrete implementations as long as they adhere to the same abstract contracts. Changes remain local.",hint:"Think of pluggable components: different payment methods, databases, or logging frameworks.",level:"expert",codeExample:`// Multiple implementations of same abstraction
List<PaymentMethod> methods = Arrays.asList(new CreditCard(), new PayPal());`},{question:"Can an abstract class have a main method?",shortAnswer:"Yes, an abstract class can have a main method, and it can be executed (though the class itself cannot be instantiated).",explanation:"The main method is static, so it belongs to the class type, not an instance. You can run it as a normal Java program.",hint:"Try it: put public static void main in an abstract class - it runs fine.",level:"intermediate",codeExample:'abstract class Test { public static void main(String[] args) { System.out.println("Hello"); } }'},{question:"What is the difference between abstraction and polymorphism?",shortAnswer:"Abstraction defines a contract; polymorphism allows using different implementations through that contract.",explanation:"Abstraction is about design (what to expect), polymorphism is about runtime behavior (which concrete method gets called).",hint:"Abstraction: 'Animal can move'. Polymorphism: a Dog runs, a Bird flies, both via move().",level:"intermediate",codeExample:`Animal a = new Dog(); // abstraction
 a.move(); // polymorphic call`},{question:"When is it better to use an interface over an abstract class in modern Java (with default methods)?",shortAnswer:"When you need multiple inheritance (implement several interfaces) or when the abstraction has no state.",explanation:"Interfaces allow a class to implement multiple types. Abstract classes still allow fields and constructors, but a class can extend only one.",hint:"If you need to add new methods without breaking existing code, use interface with default methods.",level:"expert",codeExample:`interface Flyable { default void fly() { ... } }
interface Swimmable { default void swim() { ... } }
class Duck implements Flyable, Swimmable {}`},{question:"Can you declare an abstract method in a non-abstract class?",shortAnswer:"No. If a class contains any abstract method, the class itself must be declared abstract.",explanation:"Java prevents creating instances of a class with incomplete method definitions. The abstract modifier on the class signals incompleteness.",hint:"The compiler error: 'The type X must be an abstract class to define abstract methods'.",level:"basic",codeExample:"class Bad { abstract void m(); } // ERROR"},{question:"How does abstraction help in unit testing?",shortAnswer:"It allows you to replace real implementations with mocks or stubs that adhere to the same abstraction.",explanation:"By coding to interfaces, you can inject test doubles, isolating the unit under test from external dependencies like databases or APIs.",hint:"Use Mockito to mock an interface and verify interactions without real network calls.",level:"expert",codeExample:"UserService service = new UserService(mockUserRepository); // mock implements interface"},{question:"What is the 'template method' pattern and how does it use abstraction?",shortAnswer:"Template method defines the skeleton of an algorithm in an abstract class, letting subclasses override specific steps.",explanation:"The abstract class contains a concrete method that calls abstract methods. Subclasses provide implementations for the abstract steps.",hint:"Like a recipe: the abstract class says 'boil water, add tea, steep', subclasses define what tea to add.",level:"expert",codeExample:"abstract class Brew { final void make() { boil(); add(); steep(); } abstract void add(); }"},{question:"Can we have a private abstract method?",shortAnswer:"No, because an abstract method must be overridden by subclasses, but private methods are not visible to subclasses.",explanation:"Private members are inaccessible outside the class, so a subclass cannot provide an implementation. The combination is illegal.",hint:"Compiler says: 'illegal combination of modifiers: abstract and private'.",level:"intermediate",codeExample:"// abstract private void m(); // ERROR"},{question:"What does the 'non-sealed' modifier mean in the context of sealed classes (Java 17+)?",shortAnswer:"It allows a subclass of a sealed class to be non-sealed, opening up further extension.",explanation:"Sealed classes restrict subclasses. A non-sealed subclass breaks the sealing for its own hierarchy, allowing unknown subclasses.",hint:"Sealed → permits only specific subclasses. Non-sealed → permits any subclass.",level:"expert",codeExample:`sealed class Shape permits Circle, Rectangle {}
non-sealed class Circle extends Shape {}
class FancyCircle extends Circle {} // now allowed`},{question:"How would you explain abstraction to a non-programmer?",shortAnswer:"Abstraction is like using a microwave: you press buttons (simple interface) without needing to know how microwaves work (complex internals).",explanation:"It's about hiding unnecessary detail. The microwave abstracts away magnetrons, timers, and waveguides.",hint:"Ask: Do you need to know the physics of radio waves to heat food? No.",level:"basic",codeExample:"// Press start() → internal machinery runs"},{question:"What is the relationship between abstraction and refactoring?",shortAnswer:"Abstraction allows refactoring internal code without affecting external clients, as long as the abstract contract remains unchanged.",explanation:"You can optimize, fix bugs, or change algorithms inside a class; client code that uses the public abstract interface never needs to change.",hint:"The abstract methods act as a protective shield.",level:"expert",codeExample:"// Changed implementation from ArrayList to LinkedList, but get(int) still works"},{question:"Can an abstract class be used as a type for a method parameter?",shortAnswer:"Yes, you can use an abstract class type for parameters, variables, and return types.",explanation:"This is the essence of abstraction: you write code that works with any concrete subclass of the abstract type.",hint:"It promotes loose coupling.",level:"intermediate",codeExample:"void process(Shape s) { s.draw(); } // works for Circle, Rectangle"},{question:"What is the 'abstract factory' pattern?",shortAnswer:"A creational pattern that provides an interface for creating families of related objects without specifying their concrete classes.",explanation:"It uses abstraction to decouple client code from concrete product classes. The abstract factory returns abstract products.",hint:"Example: GUIFactory creates Button and Window; WindowsFactory returns WindowsButton, WindowsWindow.",level:"expert",codeExample:`interface GUIFactory { Button createButton(); }
class WinFactory implements GUIFactory { ... }`},{question:"How does Java's 'abstract' keyword differ from 'virtual' in C++?",shortAnswer:"In Java, 'abstract' methods have no body; in C++, 'virtual' methods can have a default implementation (pure virtual = abstract).",explanation:"Java's abstract method is equivalent to C++ pure virtual function (=0). Java doesn't need 'virtual' keyword because all non-static methods are virtual by default.",hint:"C++: virtual void f() = 0; Java: abstract void f();",level:"expert",codeExample:`// C++: virtual void start() = 0;
// Java: public abstract void start();`},{question:"What happens if you try to override a concrete method with an abstract one in a subclass?",shortAnswer:"It is allowed, but the subclass must then be declared abstract because it introduces a new abstract method.",explanation:"You can 're-abstract' a method by overriding a concrete method with an abstract one. This forces further subclasses to implement it.",hint:"Rarely used, but can be useful in deep hierarchies.",level:"expert",codeExample:`class A { void m() {} }
abstract class B extends A { abstract void m(); } // allowed, B abstract`}],l=`// RemoteControlAbstraction.java\r
// Demonstrates abstraction: hiding internal circuit details behind simple buttons\r
\r
// Abstract class representing a generic remote control\r
abstract class RemoteControl {\r
    // Abstract methods (what the remote can do, but no how)\r
    public abstract void turnOn();\r
    public abstract void turnOff();\r
    public abstract void setChannel(int channel);\r
    \r
    // Concrete method (shared implementation)\r
    public void printBrand(String brand) {\r
        System.out.println("Remote brand: " + brand);\r
    }\r
}\r
\r
// Concrete implementation for a TV remote\r
class TVRemote extends RemoteControl {\r
    private boolean isOn = false;\r
    private int currentChannel = 1;\r
    \r
    @Override\r
    public void turnOn() {\r
        // Complex internal wiring hidden from user\r
        isOn = true;\r
        System.out.println("TV powered ON. Signal sent to infrared LED.");\r
    }\r
    \r
    @Override\r
    public void turnOff() {\r
        isOn = false;\r
        System.out.println("TV powered OFF. Standby circuit engaged.");\r
    }\r
    \r
    @Override\r
    public void setChannel(int channel) {\r
        if (isOn && channel >= 1 && channel <= 100) {\r
            currentChannel = channel;\r
            System.out.println("Channel set to " + channel + " (tuner frequency adjusted)");\r
        } else {\r
            System.out.println("Cannot change channel: TV is " + (isOn ? "off or invalid channel" : "off"));\r
        }\r
    }\r
    \r
    // Hidden internal method (not part of abstraction)\r
    private void validatePin(int pin) {\r
        System.out.println("PIN validated internally");\r
    }\r
}\r
\r
// Client code - user only sees the abstracted interface\r
public class RemoteControlAbstraction {\r
    public static void main(String[] args) {\r
        RemoteControl myRemote = new TVRemote();  // Abstraction in action\r
        myRemote.turnOn();        // User doesn't know about infrared signals\r
        myRemote.setChannel(42);\r
        myRemote.turnOff();\r
        // myRemote.validatePin(1234); // ERROR: private method - abstraction hides it\r
    }\r
}`,c=`// BankAccountAbstraction.java\r
// Real-world abstraction: bank account hides internal ledger and balance calculation\r
\r
abstract class BankAccount {\r
    protected double balance;\r
    \r
    public BankAccount(double initialBalance) {\r
        this.balance = initialBalance;\r
    }\r
    \r
    // Abstract methods - what you can do\r
    public abstract void deposit(double amount);\r
    public abstract void withdraw(double amount);\r
    public abstract double getBalance();\r
    \r
    // Concrete method - shared behavior\r
    public void printStatement() {\r
        System.out.println("Account statement generated (internal logs hidden)");\r
    }\r
}\r
\r
class SavingsAccount extends BankAccount {\r
    private double interestRate = 0.03;\r
    private String lastTransaction = "";\r
    \r
    public SavingsAccount(double initialBalance) {\r
        super(initialBalance);\r
    }\r
    \r
    @Override\r
    public void deposit(double amount) {\r
        if (amount > 0) {\r
            balance += amount;\r
            updateLedger("DEPOSIT", amount);   // hidden internal method\r
            System.out.println("Deposited: $" + amount);\r
        }\r
    }\r
    \r
    @Override\r
    public void withdraw(double amount) {\r
        if (amount > 0 && amount <= balance) {\r
            balance -= amount;\r
            updateLedger("WITHDRAW", amount);\r
            System.out.println("Withdrew: $" + amount);\r
        } else {\r
            System.out.println("Insufficient funds");\r
        }\r
    }\r
    \r
    @Override\r
    public double getBalance() {\r
        applyInterestIfNeeded();  // hidden calculation\r
        return balance;\r
    }\r
    \r
    // INTERNAL COMPLEXITY (hidden from client)\r
    private void updateLedger(String type, double amount) {\r
        lastTransaction = type + " of $" + amount;\r
        System.out.println("Ledger updated: " + lastTransaction);\r
    }\r
    \r
    private void applyInterestIfNeeded() {\r
        // Complex interest calculation hidden\r
        balance += balance * interestRate / 12;\r
    }\r
}\r
\r
public class BankAccountAbstraction {\r
    public static void main(String[] args) {\r
        BankAccount myAccount = new SavingsAccount(500.0);\r
        myAccount.deposit(200);\r
        myAccount.withdraw(100);\r
        System.out.println("Final balance: $" + myAccount.getBalance());\r
        // myAccount.updateLedger(...); // ERROR - hidden method\r
    }\r
}`,d=`// ShapeAbstraction.java\r
// Abstraction through geometric shapes - each shape calculates area differently\r
\r
abstract class Shape {\r
    // Abstract methods - each shape must implement its own way\r
    public abstract double calculateArea();\r
    public abstract double calculatePerimeter();\r
    \r
    // Concrete method - same for all shapes\r
    public void displayInfo() {\r
        System.out.println("Shape type: " + this.getClass().getSimpleName());\r
        System.out.println("Area: " + calculateArea());\r
        System.out.println("Perimeter: " + calculatePerimeter());\r
    }\r
}\r
\r
class Circle extends Shape {\r
    private double radius;\r
    \r
    public Circle(double radius) {\r
        this.radius = radius;\r
    }\r
    \r
    @Override\r
    public double calculateArea() {\r
        // Complex formula hidden - user just calls the method\r
        return Math.PI * radius * radius;\r
    }\r
    \r
    @Override\r
    public double calculatePerimeter() {\r
        return 2 * Math.PI * radius;\r
    }\r
}\r
\r
class Rectangle extends Shape {\r
    private double width, height;\r
    \r
    public Rectangle(double width, double height) {\r
        this.width = width;\r
        this.height = height;\r
    }\r
    \r
    @Override\r
    public double calculateArea() {\r
        return width * height;\r
    }\r
    \r
    @Override\r
    public double calculatePerimeter() {\r
        return 2 * (width + height);\r
    }\r
}\r
\r
public class ShapeAbstraction {\r
    public static void main(String[] args) {\r
        Shape s1 = new Circle(5);\r
        Shape s2 = new Rectangle(4, 6);\r
        \r
        s1.displayInfo();   // No need to know π * r² inside\r
        s2.displayInfo();\r
        \r
        // Abstraction benefit: we can treat all shapes uniformly\r
        Shape[] shapes = {s1, s2};\r
        double totalArea = 0;\r
        for (Shape shape : shapes) {\r
            totalArea += shape.calculateArea();\r
        }\r
        System.out.println("Total area: " + totalArea);\r
    }\r
}`,h=()=>{const[r,i]=a.useState(!1);return e.jsxs("div",{className:"min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-gray-100 py-12 px-4 sm:px-6 lg:px-8",children:[e.jsx("style",{children:`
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
        @keyframes softGlow {
          0%, 100% { filter: drop-shadow(0 0 2px rgba(59,130,246,0)); }
          50% { filter: drop-shadow(0 0 8px rgba(59,130,246,0.5)); }
        }
        .animate-fadeSlideUp {
          animation: fadeSlideUp 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
        }
        .animate-softGlow {
          animation: softGlow 3s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-fadeSlideUp, .animate-softGlow {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}),e.jsx("div",{className:"max-w-5xl mx-auto animate-fadeSlideUp",children:e.jsxs("div",{className:"text-center mb-12",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400",children:"Concept of Abstraction"}),e.jsx("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 mt-4 max-w-2xl mx-auto leading-relaxed",children:"Hiding complexity, revealing essentials — the art of designing clean, scalable software."})]})}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-12",children:[e.jsxs("section",{className:"bg-white/60 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 animate-fadeSlideUp",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-blue-500 pl-4 mb-4",children:"What is Abstraction?"}),e.jsxs("div",{className:"space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-blue-600 dark:text-blue-400",children:"Abstraction"})," is the process of hiding implementation details and exposing only the essential features of an object or system. It helps manage complexity by focusing on ",e.jsx("em",{children:"what"})," something does instead of ",e.jsx("em",{children:"how"})," it does it."]}),e.jsx("p",{children:"Think of driving a car: you use the steering wheel, accelerator, and brakes without knowing the intricate workings of the engine, fuel injection, or transmission. That's abstraction in action — the car provides a simple interface while hiding the complex internals."}),e.jsx("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg mt-3",children:e.jsx("p",{className:"italic",children:"✨ Real-world parallel: When you withdraw cash from an ATM, you don't need to understand the banking backend, network protocols, or dispenser mechanics. The ATM screen gives you a clean abstraction: enter PIN, choose amount, get cash."})})]})]}),e.jsxs("section",{className:"bg-white/60 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 animate-fadeSlideUp",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-green-500 pl-4 mb-4",children:"How Abstraction Works — Visualized"}),e.jsx("div",{className:"flex justify-center my-4",children:e.jsxs("svg",{viewBox:"0 0 800 320",className:"w-full max-w-3xl h-auto","aria-label":"Abstraction concept diagram",children:[e.jsxs("g",{transform:"translate(30, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"200",height:"180",rx:"12",fill:"#1e293b",className:"dark:fill-gray-700 fill-gray-200"}),e.jsx("text",{x:"100",y:"25",textAnchor:"middle",fill:"#94a3b8",fontSize:"12",children:"Internal Complexity"}),e.jsx("circle",{cx:"50",cy:"70",r:"8",fill:"#ef4444",children:e.jsx("animate",{attributeName:"opacity",values:"0.4;1;0.4",dur:"2s",repeatCount:"indefinite"})}),e.jsx("circle",{cx:"100",cy:"100",r:"6",fill:"#3b82f6",children:e.jsx("animate",{attributeName:"opacity",values:"1;0.4;1",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("circle",{cx:"150",cy:"80",r:"10",fill:"#10b981",children:e.jsx("animate",{attributeName:"opacity",values:"0.6;1;0.6",dur:"2.5s",repeatCount:"indefinite"})}),e.jsx("line",{x1:"50",y1:"70",x2:"100",y2:"100",stroke:"#cbd5e1",strokeWidth:"2",strokeDasharray:"4"}),e.jsx("line",{x1:"100",y1:"100",x2:"150",y2:"80",stroke:"#cbd5e1",strokeWidth:"2",strokeDasharray:"4"}),e.jsx("rect",{x:"30",y:"130",width:"140",height:"35",rx:"6",fill:"#475569"}),e.jsx("text",{x:"100",y:"152",textAnchor:"middle",fill:"#f8fafc",fontSize:"10",children:"Engine, wires, gears"}),e.jsx("text",{x:"100",y:"175",textAnchor:"middle",fill:"#94a3b8",fontSize:"9",children:"(Hidden details)"})]}),e.jsxs("g",{children:[e.jsx("line",{x1:"240",y1:"130",x2:"290",y2:"130",stroke:"#f59e0b",strokeWidth:"3",markerEnd:"url(#arrowhead)"}),e.jsx("text",{x:"265",y:"115",textAnchor:"middle",fill:"#f59e0b",fontSize:"11",children:"Abstract"})]}),e.jsxs("g",{transform:"translate(310, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"180",height:"180",rx:"12",fill:"#0f172a",className:"dark:fill-gray-800 fill-gray-100",stroke:"#3b82f6",strokeWidth:"2"}),e.jsx("text",{x:"90",y:"25",textAnchor:"middle",fill:"#60a5fa",fontSize:"12",children:"Simple Interface"}),e.jsx("circle",{cx:"90",cy:"80",r:"25",fill:"none",stroke:"#3b82f6",strokeWidth:"3"}),e.jsx("line",{x1:"90",y1:"55",x2:"90",y2:"105",stroke:"#3b82f6",strokeWidth:"2"}),e.jsx("line",{x1:"65",y1:"80",x2:"115",y2:"80",stroke:"#3b82f6",strokeWidth:"2"}),e.jsx("text",{x:"90",y:"145",textAnchor:"middle",fill:"#cbd5e1",fontSize:"12",children:"start()"}),e.jsx("text",{x:"90",y:"165",textAnchor:"middle",fill:"#cbd5e1",fontSize:"12",children:"accelerate()"})]}),e.jsxs("g",{children:[e.jsx("line",{x1:"500",y1:"130",x2:"550",y2:"130",stroke:"#10b981",strokeWidth:"3",markerEnd:"url(#arrowhead)"}),e.jsx("text",{x:"525",y:"115",textAnchor:"middle",fill:"#10b981",fontSize:"11",children:"Use"})]}),e.jsxs("g",{transform:"translate(570, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"190",height:"180",rx:"12",fill:"#064e3b",className:"dark:fill-emerald-900/30 fill-emerald-100"}),e.jsx("text",{x:"95",y:"25",textAnchor:"middle",fill:"#6ee7b7",fontSize:"12",children:"Focus on Essentials"}),e.jsx("path",{d:"M95,140 L75,115 L115,115 Z",fill:"#34d399"}),e.jsx("circle",{cx:"95",cy:"90",r:"22",fill:"#2dd4bf"}),e.jsx("text",{x:"95",y:"96",textAnchor:"middle",fill:"#042f2e",fontSize:"16",children:"✓"}),e.jsx("text",{x:"95",y:"160",textAnchor:"middle",fill:"#ccfbf1",fontSize:"11",children:"No internal clutter"})]}),e.jsx("defs",{children:e.jsx("marker",{id:"arrowhead",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#f59e0b"})})})]})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-center text-sm text-gray-600 dark:text-gray-400 mt-4",children:[e.jsxs("div",{className:"p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all duration-200",children:["🔧 ",e.jsx("span",{className:"font-medium",children:"Step 1:"})," Complex internal machinery"]}),e.jsxs("div",{className:"p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all duration-200",children:["🎮 ",e.jsx("span",{className:"font-medium",children:"Step 2:"})," Abstracted controls (interface)"]}),e.jsxs("div",{className:"p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all duration-200",children:["🧠 ",e.jsx("span",{className:"font-medium",children:"Step 3:"})," User interacts only with essentials"]})]})]}),e.jsxs("section",{className:"bg-white/60 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 animate-fadeSlideUp",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-purple-500 pl-4 mb-4",children:"Abstraction Through Java Code"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:["In Java, abstraction is achieved using ",e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-1 rounded",children:"abstract classes"})," and ",e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-1 rounded",children:"interfaces"}),". Here's how we hide implementation:"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(t,{fileModule:l,title:"RemoteControlAbstraction.java",highlightLines:[6,7,12,13]}),e.jsx(t,{fileModule:c,title:"BankAccountAbstraction.java",highlightLines:[8,9,14,15,20]}),e.jsx(t,{fileModule:d,title:"ShapeAbstraction.java",highlightLines:[4,5,10,11,16]})]}),e.jsx("div",{className:"mt-4 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg",children:e.jsxs("p",{className:"text-sm",children:["💡 ",e.jsx("strong",{children:"Observation:"})," The client code only knows ",e.jsx("code",{children:"turnOn()"}),", ",e.jsx("code",{children:"deposit()"}),", or ",e.jsx("code",{children:"draw()"})," — not the internal wiring or database queries. That's abstraction at work!"]})})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeSlideUp",children:[e.jsxs("div",{className:"bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 rounded-xl p-5 border border-yellow-200 dark:border-yellow-800 hover:shadow-md transition-all",children:[e.jsxs("h3",{className:"text-xl font-semibold flex items-center gap-2",children:["💎 Tips & Tricks ",e.jsx("span",{className:"text-sm font-normal text-gray-500",children:"(Industry habits)"})]}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 mt-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["Start with ",e.jsx("strong",{children:"interfaces"})," to define contracts before writing concrete classes."]}),e.jsxs("li",{children:["Use meaningful method names that reveal ",e.jsx("em",{children:"intent"})," not implementation (e.g., ",e.jsx("code",{children:"calculateTotal()"})," instead of ",e.jsx("code",{children:"addNumbersAndMultiply()"}),")."]}),e.jsx("li",{children:"Debugging mindset: abstraction helps isolate bugs — test the interface first, then dive into implementation."}),e.jsx("li",{children:"Think about “change impact”: If you change a private method, only the class itself is affected."})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 rounded-xl p-5 border border-red-200 dark:border-red-800 hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-semibold flex items-center gap-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 mt-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Leaky abstraction:"})," exposing implementation details through method names or return types."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Premature abstraction:"})," creating abstractions for code that won't change or be reused."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Over-abstraction:"})," too many tiny interfaces/classes confuse readability."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"IDE error:"})," forgetting to implement all abstract methods leads to compilation errors."]})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeSlideUp",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md border-l-4 border-green-500",children:[e.jsx("h3",{className:"text-xl font-semibold",children:"✅ Best Practices"}),e.jsxs("ul",{className:"space-y-2 mt-2 text-gray-700 dark:text-gray-300 list-disc list-inside",children:[e.jsx("li",{children:"Favor composition over inheritance when designing abstractions."}),e.jsx("li",{children:"Keep interfaces small and focused (Interface Segregation Principle)."}),e.jsxs("li",{children:["Document the ",e.jsx("em",{children:"purpose"})," of an abstraction, not just its methods."]}),e.jsxs("li",{children:["Name abstractions after roles (",e.jsx("code",{children:"PaymentProcessor"}),") not actions (",e.jsx("code",{children:"ProcessPayment"}),")."]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md border-l-4 border-blue-500",children:[e.jsx("h3",{className:"text-xl font-semibold",children:"📋 Mini Checklist"}),e.jsxs("ul",{className:"space-y-2 mt-2 text-gray-700 dark:text-gray-300 list-checkbox",children:[e.jsx("li",{children:"✔️ Does my class hide complex implementation?"}),e.jsx("li",{children:"✔️ Can a new developer use this without reading internal code?"}),e.jsx("li",{children:"✔️ Are the method names intention-revealing?"}),e.jsx("li",{children:"✔️ Have I avoided exposing internal data structures?"})]})]})]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800/60 rounded-xl p-5 border-l-8 border-indigo-400 animate-fadeSlideUp",children:[e.jsx("h3",{className:"font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-2",children:"🧠 Think about..."}),e.jsxs("p",{className:"italic text-gray-700 dark:text-gray-300 mt-1",children:["Observe carefully: In the BankAccount example, what would happen if the ",e.jsx("code",{children:"updateLedger()"})," method were public? Could external code misuse it? How does making it private improve abstraction?"]}),e.jsxs("p",{className:"text-sm text-gray-500 mt-2",children:["Try changing the visibility of ",e.jsx("code",{children:"validatePin()"})," in RemoteControlAbstraction and see the effect."]})]}),e.jsx("div",{className:"animate-fadeSlideUp",children:e.jsx(s,{title:"Abstraction in OOP - FAQs",questions:o})}),e.jsx("div",{className:"animate-fadeSlideUp mt-8",children:e.jsx(n,{note:"Abstraction is like a car dashboard: students often confuse 'hiding' with 'secrecy'. Emphasize that abstraction is about managing complexity — not security. Use real-life remote controls, ATMs, and vending machines to make it stick. Encourage them to identify abstractions in their favorite apps (e.g., the 'like' button hides database updates)."})})]})]})},W=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),m=[{question:"What is an abstract class in Java?",shortAnswer:"A class that cannot be instantiated and may contain abstract methods.",explanation:"Abstract classes serve as blueprints for subclasses. They can have constructors, fields, concrete methods, and abstract methods. They are declared with the 'abstract' keyword.",hint:"Think of it as a partially built house - you can't live in it, but you can add rooms (subclasses).",level:"basic",codeExample:"abstract class Animal { abstract void sound(); }"},{question:"What is an abstract method?",shortAnswer:"A method declared without an implementation (no body), ending with a semicolon.",explanation:"Abstract methods define a contract that subclasses must fulfill. They have no body and must be overridden in concrete subclasses. The class containing an abstract method must be abstract.",hint:"It's like a promise: 'every subclass will have this method, but they decide how it works'.",level:"basic",codeExample:"public abstract void calculate(); // no curly braces"},{question:"Can an abstract class have a constructor?",shortAnswer:"Yes, abstract classes can have constructors, and they are called when a concrete subclass is instantiated.",explanation:"The constructor initializes common state. Even though you can't instantiate the abstract class directly, its constructor runs via super() from the subclass.",hint:"The abstract class constructor runs first, then the subclass constructor.",level:"intermediate",codeExample:`abstract class Base { Base() { System.out.println("Base"); } }
class Derived extends Base { Derived() { super(); } }`},{question:"Can we have an abstract class with no abstract methods?",shortAnswer:"Yes, an abstract class can have zero abstract methods. It simply cannot be instantiated.",explanation:"Sometimes you want to prevent instantiation of a class even though it's fully implemented. Marking it abstract serves that purpose.",hint:"Useful for utility base classes that should only be extended.",level:"intermediate",codeExample:"abstract class UtilityBase { void log(String msg) { ... } } // no abstract methods"},{question:"What happens if a subclass does not implement all abstract methods of its abstract parent?",shortAnswer:"The subclass must also be declared abstract.",explanation:"Java enforces that any concrete class must provide implementations for all inherited abstract methods. Otherwise, the class remains abstract and cannot be instantiated.",hint:"Compiler error unless you add 'abstract' to the subclass.",level:"basic",codeExample:`abstract class A { abstract void m(); }
class B extends A { } // ERROR
abstract class C extends A { } // OK`},{question:"Can an abstract method be static?",shortAnswer:"No, abstract methods cannot be static because static methods belong to the class and cannot be overridden.",explanation:"Abstract methods rely on polymorphism and overriding, which requires instance methods. A static method is associated with the class itself, not an instance.",hint:"Static and abstract are contradictory - static can't be overridden, abstract must be overridden.",level:"intermediate",codeExample:"// abstract static void m(); // COMPILE ERROR"},{question:"Can an abstract method be final?",shortAnswer:"No, final prevents overriding, but abstract requires overriding. They are mutually exclusive.",explanation:"A final method cannot be changed in subclasses. An abstract method has no body and must be overridden. Combining them is illegal.",hint:"You can't have a method that both must be overridden and cannot be overridden.",level:"intermediate",codeExample:"// abstract final void m(); // ERROR"},{question:"Can an abstract method be private?",shortAnswer:"No, private methods are not visible to subclasses, so they cannot be overridden. Abstract methods must be overridable.",explanation:"Private members are accessible only within the declaring class. Since subclasses cannot see them, they cannot provide an implementation. The combination is illegal.",hint:"If a subclass can't see it, it can't implement it.",level:"intermediate",codeExample:"// abstract private void m(); // ERROR"},{question:"What is the access level of an abstract method?",shortAnswer:"They can be public, protected, or default (package-private), but not private.",explanation:"Abstract methods need to be accessible to subclasses for overriding. private would defeat that purpose. public is most common.",hint:"protected is useful when you want subclasses in different packages to implement.",level:"intermediate",codeExample:"protected abstract void init(); // allowed"},{question:"Can we declare an abstract method in a non-abstract class?",shortAnswer:"No. If a class contains any abstract method, the class must be declared abstract.",explanation:"A non-abstract class is considered 'complete' and can be instantiated. An abstract method would be incomplete, so Java prohibits this.",hint:"Compiler error: 'The type X must be an abstract class to define abstract methods'.",level:"basic",codeExample:"class Bad { abstract void m(); } // ERROR"},{question:"Can an abstract class implement an interface?",shortAnswer:"Yes, an abstract class can implement an interface and may choose to implement some or none of its methods.",explanation:"The abstract class can provide default implementations for some methods, leaving others abstract for subclasses to implement.",hint:"This is useful for adapter classes where you only want to override a few methods.",level:"intermediate",codeExample:`interface Drawable { void draw(); void resize(); }
abstract class Shape implements Drawable { public void resize() {...} } // draw() remains abstract`},{question:"Can an abstract class extend another abstract class?",shortAnswer:"Yes, an abstract class can extend another abstract class, and it may choose to implement some of the parent's abstract methods or leave them abstract.",explanation:"This allows hierarchical abstraction. Each subclass can become more concrete or remain abstract.",hint:"Like a family tree: Grandparent abstract, Parent abstract, Child concrete.",level:"intermediate",codeExample:`abstract class A { abstract void a(); }
abstract class B extends A { void a() {...} } // implements a, may add more abstract methods`},{question:"How do you call an abstract method from a concrete method in the same abstract class?",shortAnswer:"Just call it like any other method. The actual implementation will be determined at runtime based on the concrete subclass.",explanation:"This is the basis of the Template Method pattern. The abstract class defines the algorithm structure, calling abstract methods that subclasses implement.",hint:"The abstract method acts as a placeholder that will be filled by subclasses.",level:"advanced",codeExample:"abstract class Game { final void play() { start(); playTurn(); end(); } abstract void start(); abstract void playTurn(); abstract void end(); }"},{question:"What is the difference between an abstract class and a concrete class?",shortAnswer:"Concrete classes can be instantiated and have all methods implemented; abstract classes cannot be instantiated and may have abstract methods.",explanation:"Concrete classes are 'complete' and ready to use. Abstract classes are 'incomplete' and serve as templates.",hint:"Concrete = ready-to-use object; Abstract = template/blueprint.",level:"basic",codeExample:`abstract class Vehicle {} // cannot new
class Car extends Vehicle {} // concrete, can new`},{question:"Can we have a final abstract class?",shortAnswer:"No, because final prevents inheritance and abstract requires inheritance.",explanation:"A final class cannot be extended, but an abstract class is designed to be extended. The modifiers conflict.",hint:"Illegal combination: 'abstract final' results in compile-time error.",level:"intermediate",codeExample:"// abstract final class X {} // COMPILE ERROR"},{question:"Can an abstract class have a main method?",shortAnswer:"Yes, an abstract class can have a main method, and it can be executed (though the class itself cannot be instantiated).",explanation:"The main method is static, so it belongs to the class type, not an instance. You can run it as a normal Java program.",hint:"Try it: put public static void main in an abstract class - it runs fine.",level:"intermediate",codeExample:'abstract class Test { public static void main(String[] args) { System.out.println("Hello"); } }'},{question:"What is the purpose of the 'abstract' keyword on a class that has no abstract methods?",shortAnswer:"To prevent instantiation of the class, even though it is fully implemented.",explanation:"Sometimes you want a class to serve only as a base class (like a utility of common code) and not be instantiated on its own.",hint:"It signals 'this class is meant to be extended, not used directly'.",level:"intermediate",codeExample:`abstract class BaseLogger {
  void log(String msg) { System.out.println(msg); }
}
// BaseLogger b = new BaseLogger(); // ERROR`},{question:"Can an abstract method have a body if it's defined in an interface (default method)?",shortAnswer:"Default methods in interfaces have bodies but are not abstract. Abstract methods by definition have no body.",explanation:"Since Java 8, interfaces can have default and static methods with implementations. But the 'abstract' keyword on an interface method is redundant and the method still has no body.",hint:"Default methods provide a body, abstract methods do not. They are different concepts.",level:"advanced",codeExample:'interface I { default void m() { System.out.println("body"); } } // not abstract'},{question:"What is the 'abstract' modifier's effect on performance?",shortAnswer:"Negligible. Abstract methods use dynamic dispatch (virtual method invocation) similar to overridden methods.",explanation:"The JVM handles abstract method calls efficiently. The performance difference compared to concrete methods is usually not a concern unless in extremely tight loops.",hint:"Focus on design clarity first; micro-optimizations rarely matter.",level:"expert",codeExample:"// Abstract method call uses invokevirtual bytecode, same as overridden concrete method"},{question:"How does an abstract class differ from an interface in Java 8+?",shortAnswer:"Abstract classes can have state (instance variables) and constructors; interfaces cannot (except static final constants).",explanation:"Both can have default/concrete methods, but abstract classes allow non-final fields and constructors. A class can implement multiple interfaces but extend only one class.",hint:"Use abstract class when you need to share state or common initialization code.",level:"intermediate",codeExample:`abstract class A { int x; A(int x) { this.x = x; } }
interface I { int x = 10; } // implicitly public static final`},{question:"Can we use the 'abstract' keyword with a method in an enum?",shortAnswer:"Yes, you can declare abstract methods in an enum and provide constant-specific implementations.",explanation:"Enum constants can have their own class bodies, allowing you to override abstract methods defined in the enum declaration.",hint:"This is a powerful pattern for strategy enums.",level:"expert",codeExample:"enum Operation { PLUS { double apply(double a, double b) { return a+b; } }, MINUS { ... }; abstract double apply(double a, double b); }"},{question:"What happens if you try to override a concrete method with an abstract one in a subclass?",shortAnswer:"It is allowed, but the subclass must then be declared abstract because it introduces a new abstract method.",explanation:"You can 're-abstract' a method by overriding a concrete method with an abstract one. This forces further subclasses to implement it.",hint:"Rarely used, but can be useful in deep hierarchies.",level:"expert",codeExample:`class A { void m() {} }
abstract class B extends A { abstract void m(); } // allowed, B abstract`},{question:"Can an abstract class be annotated with @FunctionalInterface?",shortAnswer:"No, because @FunctionalInterface requires an interface with exactly one abstract method. Abstract classes are not interfaces.",explanation:"Functional interfaces are a specific concept for lambda expressions. Abstract classes cannot be used as functional interfaces.",hint:"Only interfaces can be functional interfaces.",level:"intermediate",codeExample:"// @FunctionalInterface abstract class X {} // COMPILE ERROR"},{question:"What is the difference between an abstract method and a virtual method in C++?",shortAnswer:"In Java, all non-static, non-final methods are virtual by default. Abstract method is like pure virtual in C++ (=0).",explanation:"Java's abstract method has no body and forces overriding. C++ pure virtual function (=0) is analogous. Java doesn't need a separate 'virtual' keyword.",hint:"C++: virtual void f() = 0; Java: abstract void f();",level:"expert",codeExample:`// C++: virtual void start() = 0;
// Java: public abstract void start();`},{question:"Can we declare a generic abstract method?",shortAnswer:"Yes, abstract methods can be generic, just like concrete methods.",explanation:"Type parameters can be declared at the method level, allowing subclasses to provide type-safe implementations.",hint:"Useful for abstract algorithms that work with different types.",level:"advanced",codeExample:"abstract class Processor { abstract <T> T process(T input); }"},{question:"How does the JVM handle abstract method invocation?",shortAnswer:"Using invokevirtual bytecode, same as concrete method invocation. The receiver type determines the actual method to call.",explanation:"At runtime, the JVM looks up the method in the actual object's class. If the method is abstract in the declared type but implemented in the concrete subclass, it works fine.",hint:"Polymorphism works the same for abstract and overridden concrete methods.",level:"expert",codeExample:"// Animal a = new Dog(); a.sound(); // sound() is abstract in Animal, implemented in Dog"},{question:"Can an abstract class have a synchronized method?",shortAnswer:"Yes, abstract methods can be synchronized? Actually, 'abstract synchronized' is illegal because synchronization is an implementation detail.",explanation:"You cannot declare an abstract method as synchronized because synchronized affects the implementation (acquiring a lock), which an abstract method doesn't have.",hint:"Synchronized is a concrete behavior; abstract methods have no behavior.",level:"advanced",codeExample:"// abstract synchronized void m(); // COMPILE ERROR"},{question:"What is the 'abstract' keyword's role in the Template Method pattern?",shortAnswer:"Abstract methods define the customizable steps, while a concrete template method defines the algorithm structure.",explanation:"The abstract class declares abstract methods for steps that vary. A final concrete method calls these abstract methods in a specific order.",hint:"It's a classic design pattern that heavily uses abstract methods.",level:"expert",codeExample:"abstract class DataParser { final void parse() { readData(); processData(); writeData(); } abstract void readData(); abstract void processData(); abstract void writeData(); }"},{question:"Can we have a static abstract method?",shortAnswer:"No, static methods cannot be abstract because they are not inherited in a polymorphic sense.",explanation:"Static methods belong to the class and are resolved at compile time, not runtime. Abstract methods require runtime polymorphism.",hint:"If you need a static 'factory' method that returns subclasses, make it concrete.",level:"intermediate",codeExample:"// abstract static void create(); // ERROR"},{question:"What is the default return type of an abstract method if not specified?",shortAnswer:"There is no default; you must specify a return type (including void).",explanation:"Like any method, abstract methods must declare a return type. void is allowed, but you must write it explicitly.",hint:"Abstract void doSomething(); // void is the return type",level:"basic",codeExample:"abstract void process(); // void return type"},{question:"Can an abstract method throw exceptions?",shortAnswer:"Yes, abstract methods can declare throws clauses, and subclasses must follow the same exception rules (same or subclass).",explanation:"The throws clause is part of the method contract. Subclasses can throw the same exception, a subclass, or no exception (if the declared exception is unchecked).",hint:"Checked exceptions must be handled or declared by the subclass implementation.",level:"intermediate",codeExample:"abstract void loadData() throws IOException;"}],b=`// AbstractClassDemo.java\r
// Demonstrates the basic syntax of abstract classes and methods\r
\r
// Abstract class with both concrete and abstract methods\r
abstract class Database {\r
    // Concrete method - shared by all databases\r
    public void connect() {\r
        System.out.println("Establishing database connection...");\r
    }\r
    \r
    // Concrete method\r
    public void disconnect() {\r
        System.out.println("Closing database connection...");\r
    }\r
    \r
    // Abstract method - each database executes queries differently\r
    public abstract void executeQuery(String sql);\r
    \r
    // Another abstract method\r
    public abstract int getRowCount();\r
}\r
\r
// Concrete subclass - MySQL implementation\r
class MySQLDatabase extends Database {\r
    @Override\r
    public void executeQuery(String sql) {\r
        System.out.println("MySQL executing: " + sql);\r
        // MySQL-specific query parsing and execution\r
    }\r
    \r
    @Override\r
    public int getRowCount() {\r
        System.out.println("MySQL: Counting rows using SHOW TABLE STATUS");\r
        return 42; // simulated\r
    }\r
}\r
\r
// Concrete subclass - PostgreSQL implementation\r
class PostgresDatabase extends Database {\r
    @Override\r
    public void executeQuery(String sql) {\r
        System.out.println("PostgreSQL executing: " + sql);\r
        // PostgreSQL-specific execution\r
    }\r
    \r
    @Override\r
    public int getRowCount() {\r
        System.out.println("PostgreSQL: Counting rows using pg_stat_user_tables");\r
        return 99; // simulated\r
    }\r
}\r
\r
public class AbstractClassDemo {\r
    public static void main(String[] args) {\r
        // Database db = new Database(); // ERROR: cannot instantiate abstract class\r
        \r
        Database db1 = new MySQLDatabase();\r
        db1.connect();\r
        db1.executeQuery("SELECT * FROM users");\r
        System.out.println("Row count: " + db1.getRowCount());\r
        db1.disconnect();\r
        \r
        System.out.println();\r
        \r
        Database db2 = new PostgresDatabase();\r
        db2.connect();\r
        db2.executeQuery("SELECT * FROM orders");\r
        System.out.println("Row count: " + db2.getRowCount());\r
        db2.disconnect();\r
    }\r
}`,p=`// AbstractMethodDemo.java\r
// Focus on abstract method rules and behavior\r
\r
abstract class Employee {\r
    protected String name;\r
    protected double baseSalary;\r
    \r
    public Employee(String name, double baseSalary) {\r
        this.name = name;\r
        this.baseSalary = baseSalary;\r
    }\r
    \r
    // Concrete method\r
    public void printDetails() {\r
        System.out.println("Employee: " + name);\r
        System.out.println("Base Salary: $" + baseSalary);\r
        System.out.println("Total Salary: $" + calculateSalary()); // calls abstract method\r
    }\r
    \r
    // Abstract method - each employee type has its own salary calculation\r
    public abstract double calculateSalary();\r
    \r
    // Abstract method with parameters\r
    public abstract void giveBonus(double amount);\r
}\r
\r
class FullTimeEmployee extends Employee {\r
    private double annualBonus;\r
    \r
    public FullTimeEmployee(String name, double baseSalary, double annualBonus) {\r
        super(name, baseSalary);\r
        this.annualBonus = annualBonus;\r
    }\r
    \r
    @Override\r
    public double calculateSalary() {\r
        // Full-time: base salary + annual bonus / 12\r
        return baseSalary + (annualBonus / 12);\r
    }\r
    \r
    @Override\r
    public void giveBonus(double amount) {\r
        annualBonus += amount;\r
        System.out.println(name + " received bonus of $" + amount);\r
    }\r
}\r
\r
class ContractEmployee extends Employee {\r
    private int hoursWorked;\r
    private double hourlyRate;\r
    \r
    public ContractEmployee(String name, double hourlyRate, int hoursWorked) {\r
        super(name, 0); // baseSalary not used for contractors\r
        this.hourlyRate = hourlyRate;\r
        this.hoursWorked = hoursWorked;\r
    }\r
    \r
    @Override\r
    public double calculateSalary() {\r
        // Contractor: hourly rate * hours worked\r
        return hourlyRate * hoursWorked;\r
    }\r
    \r
    @Override\r
    public void giveBonus(double amount) {\r
        // Contractors might not get bonuses, but we implement anyway\r
        System.out.println(name + " (contractor) received special payment of $" + amount);\r
        hourlyRate += (amount / hoursWorked);\r
    }\r
}\r
\r
public class AbstractMethodDemo {\r
    public static void main(String[] args) {\r
        Employee emp1 = new FullTimeEmployee("Swadeep", 5000, 12000);\r
        Employee emp2 = new ContractEmployee("Tuhina", 45, 160);\r
        \r
        emp1.printDetails();\r
        emp1.giveBonus(2000);\r
        emp1.printDetails();\r
        \r
        System.out.println();\r
        \r
        emp2.printDetails();\r
        emp2.giveBonus(500);\r
        emp2.printDetails();\r
    }\r
}\r
`,u=`// VehicleAbstractExample.java\r
// Real-world abstraction: Vehicle with abstract refuel method\r
\r
abstract class Vehicle {\r
    protected String model;\r
    protected int fuelLevel; // in liters or percentage\r
    \r
    public Vehicle(String model) {\r
        this.model = model;\r
        this.fuelLevel = 0;\r
    }\r
    \r
    // Concrete method - common for all vehicles\r
    public void start() {\r
        if (fuelLevel > 0) {\r
            System.out.println(model + " engine started. Vroom!");\r
        } else {\r
            System.out.println(model + " cannot start. No fuel/charge!");\r
        }\r
    }\r
    \r
    public void stop() {\r
        System.out.println(model + " engine stopped.");\r
    }\r
    \r
    // Concrete method with default behavior (can be overridden)\r
    public void displayFuelStatus() {\r
        System.out.println(model + " fuel/charge level: " + fuelLevel);\r
    }\r
    \r
    // Abstract method - each vehicle refuels differently\r
    public abstract void refuel(int amount);\r
    \r
    // Another abstract method\r
    public abstract int getRange();\r
}\r
\r
class PetrolCar extends Vehicle {\r
    private int fuelEfficiency; // km per liter\r
    \r
    public PetrolCar(String model, int fuelEfficiency) {\r
        super(model);\r
        this.fuelEfficiency = fuelEfficiency;\r
    }\r
    \r
    @Override\r
    public void refuel(int liters) {\r
        if (liters > 0) {\r
            fuelLevel += liters;\r
            System.out.println(model + " refueled with " + liters + " liters of petrol.");\r
            System.out.println("Fuel level now: " + fuelLevel + " liters");\r
        }\r
    }\r
    \r
    @Override\r
    public int getRange() {\r
        return fuelLevel * fuelEfficiency;\r
    }\r
}\r
\r
class ElectricCar extends Vehicle {\r
    private int batteryEfficiency; // km per kWh\r
    private int maxBattery = 100; // percentage\r
    \r
    public ElectricCar(String model, int batteryEfficiency) {\r
        super(model);\r
        this.batteryEfficiency = batteryEfficiency;\r
        this.fuelLevel = 0; // fuelLevel represents charge %\r
    }\r
    \r
    @Override\r
    public void refuel(int chargePercent) {\r
        if (chargePercent > 0 && chargePercent <= 100) {\r
            fuelLevel = Math.min(maxBattery, chargePercent);\r
            System.out.println(model + " charged to " + fuelLevel + "%.");\r
            System.out.println("Battery level: " + fuelLevel + "%");\r
        }\r
    }\r
    \r
    @Override\r
    public int getRange() {\r
        // range = battery% * efficiency (simplified)\r
        return (fuelLevel * batteryEfficiency) / 100;\r
    }\r
    \r
    // Additional electric-specific method\r
    public void displayBatteryHealth() {\r
        System.out.println(model + " battery health: optimal");\r
    }\r
}\r
\r
public class VehicleAbstractExample {\r
    public static void main(String[] args) {\r
        Vehicle car = new PetrolCar("Toyota Camry", 15);\r
        Vehicle ev = new ElectricCar("Tesla Model 3", 200);\r
        \r
        car.refuel(40);\r
        car.start();\r
        System.out.println("Range: " + car.getRange() + " km");\r
        car.stop();\r
        \r
        System.out.println();\r
        \r
        ev.refuel(80);\r
        ev.start();\r
        System.out.println("Range: " + ev.getRange() + " km");\r
        ev.stop();\r
        \r
        // ((ElectricCar) ev).displayBatteryHealth(); // downcasting to access specific method\r
    }\r
}`,x=()=>{const[r,i]=a.useState(!1);return e.jsxs("div",{className:"min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-gray-100 py-12 px-4 sm:px-6 lg:px-8",children:[e.jsx("style",{children:`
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
        @keyframes softGlow {
          0%, 100% { filter: drop-shadow(0 0 2px rgba(59,130,246,0)); }
          50% { filter: drop-shadow(0 0 8px rgba(59,130,246,0.5)); }
        }
        .animate-fadeSlideUp {
          animation: fadeSlideUp 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
        }
        .animate-softGlow {
          animation: softGlow 3s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-fadeSlideUp, .animate-softGlow {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}),e.jsx("div",{className:"max-w-5xl mx-auto animate-fadeSlideUp",children:e.jsxs("div",{className:"text-center mb-12",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400",children:"Abstract Class & Abstract Methods"}),e.jsx("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 mt-4 max-w-2xl mx-auto leading-relaxed",children:"Blueprints for inheritance — defining contracts that subclasses must fulfill."})]})}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-12",children:[e.jsxs("section",{className:"bg-white/60 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 animate-fadeSlideUp",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-purple-500 pl-4 mb-4",children:"What is an Abstract Class?"}),e.jsxs("div",{className:"space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed",children:[e.jsxs("p",{children:["An ",e.jsx("strong",{className:"text-purple-600 dark:text-purple-400",children:"abstract class"})," is a class that cannot be instantiated. It serves as a blueprint for other classes. It may contain both ",e.jsx("strong",{children:"abstract methods"})," (without a body) and ",e.jsx("strong",{children:"concrete methods"})," (with implementation)."]}),e.jsxs("p",{children:["Think of an abstract class as a ",e.jsx("em",{children:"partial template"}),'. For example, a "Recipe" abstract class might have a concrete method ',e.jsx("code",{children:"boilWater()"})," and an abstract method ",e.jsx("code",{children:"addIngredients()"})," — each specific dish decides what ingredients to add."]}),e.jsx("div",{className:"bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg mt-3",children:e.jsx("p",{className:"italic",children:'✨ Real-world parallel: A "Vehicle" abstract class defines common behaviors (start, stop) but leaves "refuel()" abstract because electric cars refuel differently than petrol cars.'})})]})]}),e.jsxs("section",{className:"bg-white/60 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 animate-fadeSlideUp",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-pink-500 pl-4 mb-4",children:"What is an Abstract Method?"}),e.jsxs("div",{className:"space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed",children:[e.jsxs("p",{children:["An ",e.jsx("strong",{className:"text-pink-600 dark:text-pink-400",children:"abstract method"})," is a method declared without an implementation (no body). It ends with a semicolon. Subclasses ",e.jsx("strong",{children:"must"})," override and provide a body for all abstract methods (unless the subclass is also abstract)."]}),e.jsx("div",{className:"bg-gray-100 dark:bg-gray-800 p-3 rounded font-mono text-sm overflow-x-auto",children:e.jsx("pre",{className:"text-gray-800 dark:text-gray-200",children:`// Abstract method signature
public abstract void calculateSalary();

// No curly braces, just a semicolon`})}),e.jsxs("ul",{className:"list-disc list-inside space-y-1 mt-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Prototype:"})," `access_modifier abstract return_type method_name(parameters);`"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Return type:"})," Can be any valid Java type (void, primitive, object)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Purpose:"})," To enforce that every subclass provides its own implementation of that behavior."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"When to use:"})," When you want to declare a common behavior that must be implemented by all subclasses, but each subclass does it differently."]})]})]})]}),e.jsxs("section",{className:"bg-white/60 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 animate-fadeSlideUp",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-indigo-500 pl-4 mb-4",children:"Visualizing Abstract Class & Methods"}),e.jsx("div",{className:"flex justify-center my-4",children:e.jsxs("svg",{viewBox:"0 0 800 400",className:"w-full max-w-3xl h-auto","aria-label":"Abstract class blueprint diagram",children:[e.jsxs("g",{transform:"translate(50, 20)",children:[e.jsx("rect",{x:"0",y:"0",width:"300",height:"200",rx:"12",fill:"#2d3748",className:"dark:fill-gray-700 fill-gray-200",stroke:"#a855f7",strokeWidth:"2",strokeDasharray:"8 4"}),e.jsx("text",{x:"150",y:"30",textAnchor:"middle",fill:"#d8b4fe",fontSize:"14",fontWeight:"bold",children:"«abstract» Vehicle"}),e.jsx("line",{x1:"10",y1:"45",x2:"290",y2:"45",stroke:"#a855f7",strokeWidth:"1"}),e.jsx("text",{x:"20",y:"70",fill:"#cbd5e1",fontSize:"12",children:"- fuelLevel: int"}),e.jsx("text",{x:"20",y:"90",fill:"#cbd5e1",fontSize:"12",children:"+ start(): void"}),e.jsx("text",{x:"20",y:"110",fill:"#cbd5e1",fontSize:"12",children:"+ stop(): void"}),e.jsx("text",{x:"20",y:"130",fill:"#f472b6",fontSize:"12",fontStyle:"italic",children:"+ refuel(): void  (abstract)"}),e.jsx("text",{x:"20",y:"150",fill:"#f472b6",fontSize:"12",fontStyle:"italic",children:"+ getMileage(): double (abstract)"})]}),e.jsx("line",{x1:"360",y1:"120",x2:"420",y2:"120",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrowOrange)"}),e.jsx("text",{x:"390",y:"110",textAnchor:"middle",fill:"#f59e0b",fontSize:"11",children:"extends"}),e.jsxs("g",{transform:"translate(430, 20)",children:[e.jsx("rect",{x:"0",y:"0",width:"280",height:"200",rx:"12",fill:"#1e293b",className:"dark:fill-gray-800 fill-gray-100",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"140",y:"30",textAnchor:"middle",fill:"#6ee7b7",fontSize:"14",fontWeight:"bold",children:"Car"}),e.jsx("line",{x1:"10",y1:"45",x2:"270",y2:"45",stroke:"#10b981",strokeWidth:"1"}),e.jsxs("text",{x:"20",y:"70",fill:"#cbd5e1",fontSize:"12",children:["+ refuel(): void ","{"]}),e.jsx("text",{x:"30",y:"90",fill:"#9ca3af",fontSize:"11",children:"// Open fuel cap"}),e.jsx("text",{x:"30",y:"110",fill:"#9ca3af",fontSize:"11",children:"// Insert nozzle"}),e.jsx("text",{x:"30",y:"130",fill:"#9ca3af",fontSize:"11",children:"// Pump petrol"}),e.jsx("text",{x:"20",y:"150",fill:"#cbd5e1",fontSize:"12",children:"}"})]}),e.jsx("line",{x1:"360",y1:"280",x2:"420",y2:"280",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrowOrange)"}),e.jsx("text",{x:"390",y:"270",textAnchor:"middle",fill:"#f59e0b",fontSize:"11",children:"extends"}),e.jsxs("g",{transform:"translate(430, 230)",children:[e.jsx("rect",{x:"0",y:"0",width:"280",height:"200",rx:"12",fill:"#1e293b",className:"dark:fill-gray-800 fill-gray-100",stroke:"#3b82f6",strokeWidth:"2"}),e.jsx("text",{x:"140",y:"30",textAnchor:"middle",fill:"#93c5fd",fontSize:"14",fontWeight:"bold",children:"ElectricCar"}),e.jsx("line",{x1:"10",y1:"45",x2:"270",y2:"45",stroke:"#3b82f6",strokeWidth:"1"}),e.jsxs("text",{x:"20",y:"70",fill:"#cbd5e1",fontSize:"12",children:["+ refuel(): void ","{"]}),e.jsx("text",{x:"30",y:"90",fill:"#9ca3af",fontSize:"11",children:"// Connect charger"}),e.jsx("text",{x:"30",y:"110",fill:"#9ca3af",fontSize:"11",children:"// Authenticate"}),e.jsx("text",{x:"30",y:"130",fill:"#9ca3af",fontSize:"11",children:"// Charge battery"}),e.jsx("text",{x:"20",y:"150",fill:"#cbd5e1",fontSize:"12",children:"}"})]}),e.jsx("defs",{children:e.jsx("marker",{id:"arrowOrange",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#f59e0b"})})})]})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-3 text-center text-sm text-gray-600 dark:text-gray-400 mt-4",children:[e.jsxs("div",{className:"p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-all",children:["📐 ",e.jsx("span",{className:"font-medium",children:"Abstract Class"})," – Incomplete template"]}),e.jsxs("div",{className:"p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-all",children:["⚙️ ",e.jsx("span",{className:"font-medium",children:"Abstract Method"})," – No body, must be overridden"]}),e.jsxs("div",{className:"p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-all",children:["🏎️ ",e.jsx("span",{className:"font-medium",children:"Concrete Class"})," – Provides implementations"]})]})]}),e.jsxs("section",{className:"bg-white/60 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 animate-fadeSlideUp",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-blue-500 pl-4 mb-4",children:"Java Implementation"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:"Let's see abstract classes and methods in action:"}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(t,{fileModule:b,title:"AbstractClassDemo.java",highlightLines:[4,5,8,9,14,15]}),e.jsx(t,{fileModule:p,title:"AbstractMethodDemo.java",highlightLines:[5,6,11,12,17,18,22]}),e.jsx(t,{fileModule:u,title:"VehicleAbstractExample.java",highlightLines:[4,5,10,11,16,17,24,25]})]}),e.jsx("div",{className:"mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg",children:e.jsxs("p",{className:"text-sm",children:["💡 ",e.jsx("strong",{children:"Observation:"})," Notice how each subclass provides its own version of ",e.jsx("code",{children:"calculateArea()"})," or ",e.jsx("code",{children:"refuel()"}),". The abstract class defines ",e.jsx("strong",{children:"what"})," to do, subclasses define ",e.jsx("strong",{children:"how"}),"."]})})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeSlideUp",children:[e.jsxs("div",{className:"bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 rounded-xl p-5 border border-yellow-200 dark:border-yellow-800 hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-semibold flex items-center gap-2",children:"💎 Tips & Tricks"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 mt-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["Use abstract classes when you have ",e.jsx("strong",{children:"common code"})," to share among closely related classes."]}),e.jsxs("li",{children:["Abstract methods are a form of ",e.jsx("strong",{children:"contract"})," — they force subclasses to implement specific behavior."]}),e.jsx("li",{children:"You can call abstract methods from concrete methods inside the abstract class (template method pattern)."}),e.jsx("li",{children:"Debugging tip: If a subclass fails to implement an abstract method, the compiler error will tell you exactly which method is missing."})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 rounded-xl p-5 border border-red-200 dark:border-red-800 hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-semibold flex items-center gap-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 mt-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting to override all abstract methods"}),' – compiler error: "The type X must implement inherited abstract method".']}),e.jsxs("li",{children:[e.jsx("strong",{children:"Trying to instantiate an abstract class"}),' – error: "Cannot instantiate the type AbstractClass".']}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using abstract when interface would be better"})," – if no state or common code, prefer interface."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Making methods abstract unnecessarily"})," – only when you truly need different implementations per subclass."]})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeSlideUp",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md border-l-4 border-green-500",children:[e.jsx("h3",{className:"text-xl font-semibold",children:"✅ Best Practices"}),e.jsxs("ul",{className:"space-y-2 mt-2 text-gray-700 dark:text-gray-300 list-disc list-inside",children:[e.jsx("li",{children:"Keep abstract classes focused on a single responsibility."}),e.jsxs("li",{children:['Name abstract classes with "Base" or "Abstract" prefix (e.g., ',e.jsx("code",{children:"AbstractEmployee"}),")."]}),e.jsx("li",{children:"Provide as much concrete functionality as possible to avoid code duplication."}),e.jsxs("li",{children:["Use ",e.jsx("code",{children:"@Override"})," annotation when implementing abstract methods."]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md border-l-4 border-blue-500",children:[e.jsx("h3",{className:"text-xl font-semibold",children:"📋 Mini Checklist"}),e.jsxs("ul",{className:"space-y-2 mt-2 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"✔️ Is the class intended to be a base class?"}),e.jsx("li",{children:"✔️ Does it have at least one abstract method? (optional but common)"}),e.jsxs("li",{children:["✔️ Did you mark the class as ",e.jsx("code",{children:"abstract"}),"?"]}),e.jsx("li",{children:"✔️ Did all concrete subclasses implement every abstract method?"})]})]})]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800/60 rounded-xl p-5 border-l-8 border-indigo-400 animate-fadeSlideUp",children:[e.jsx("h3",{className:"font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-2",children:"🧠 Think about..."}),e.jsxs("p",{className:"italic text-gray-700 dark:text-gray-300 mt-1",children:["Observe carefully: In the Vehicle example, why is ",e.jsx("code",{children:"start()"})," concrete but ",e.jsx("code",{children:"refuel()"})," abstract? What would happen if ",e.jsx("code",{children:"start()"})," were also abstract?"]}),e.jsx("p",{className:"text-sm text-gray-500 mt-2",children:"Try changing the abstract class to remove the abstract keyword from the class but keep the abstract method. What error do you get?"})]}),e.jsx("div",{className:"animate-fadeSlideUp",children:e.jsx(s,{title:"Abstract Class & Abstract Methods - FAQs",questions:m})}),e.jsx("div",{className:"animate-fadeSlideUp mt-8",children:e.jsx(n,{note:"Students often confuse abstract classes with interfaces. Emphasize that abstract classes can hold state (fields) and provide partial implementation. Use the analogy of a 'partially built house' — you can't live in it (instantiate), but you can add rooms (concrete subclasses). Encourage them to identify abstract methods in Java's standard library (e.g., HttpServlet's doGet(), doPost() are abstract)."})})]})]})},q=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),y=[{question:"What happens if you declare an abstract method in a non-abstract class?",shortAnswer:"Compiler error: 'The abstract method can only be defined by an abstract class'.",explanation:"Java requires that any class containing an abstract method must be declared abstract. This ensures that incomplete classes cannot be instantiated.",hint:"If a class has an abstract method, it's incomplete — mark it abstract.",level:"basic",codeExample:"class Bad { abstract void m(); } // ERROR"},{question:"Can you instantiate an abstract class using the 'new' keyword?",shortAnswer:"No, abstract classes cannot be instantiated directly.",explanation:"Abstract classes are incomplete (may have abstract methods without bodies). Java prevents creating instances to avoid calling undefined methods.",hint:"You can only instantiate concrete subclasses.",level:"basic",codeExample:`abstract class A {}
// A a = new A(); // ERROR`},{question:"What is the rule about abstract methods and method bodies?",shortAnswer:"Abstract methods cannot have a body — they must end with a semicolon.",explanation:"An abstract method declares a contract but provides no implementation. Subclasses are responsible for the body.",hint:"No curly braces for abstract methods.",level:"basic",codeExample:`public abstract void doIt(); // correct
// public abstract void doIt() {} // ERROR`},{question:"Can an abstract method be private? Why or why not?",shortAnswer:"No, because private methods are not visible to subclasses, so they cannot be overridden.",explanation:"Abstract methods rely on subclasses to provide implementation. A private method cannot be accessed or overridden by a subclass, defeating the purpose.",hint:"Private = invisible to children. Abstract = must be implemented by children. They conflict.",level:"intermediate",codeExample:"// private abstract void m(); // ILLEGAL"},{question:"Can an abstract method be static?",shortAnswer:"No, static methods belong to the class and cannot be overridden; abstract methods require overriding.",explanation:"Static methods are resolved at compile-time based on the reference type, not runtime polymorphism. Abstract methods depend on dynamic dispatch.",hint:"You cannot override static methods, but abstract methods demand overriding.",level:"intermediate",codeExample:"// public static abstract void m(); // ERROR"},{question:"Can an abstract method be final?",shortAnswer:"No, final prevents overriding, but abstract methods must be overridden.",explanation:"Final methods cannot be changed in subclasses. An abstract method has no body and requires a subclass to provide one — the two modifiers are mutually exclusive.",hint:"You can't have a method that both must be overridden and cannot be overridden.",level:"intermediate",codeExample:"// public final abstract void m(); // ERROR"},{question:"If a subclass does not implement all abstract methods from its abstract parent, what must it be?",shortAnswer:"The subclass must also be declared abstract.",explanation:"A class that inherits abstract methods without implementing them is itself incomplete and must be marked abstract.",hint:"The 'abstract' keyword cascades down until all methods are implemented.",level:"basic",codeExample:`abstract class A { abstract void m1(); abstract void m2(); }
abstract class B extends A { void m1() {} } // B is still abstract because m2() missing`},{question:"Can an abstract class be final?",shortAnswer:"No, because final prevents inheritance, but abstract classes are designed to be extended.",explanation:"Final means no subclasses allowed. Abstract means incomplete and requires subclassing. They are contradictory.",hint:"A class cannot be both a blueprint (abstract) and unchangeable (final).",level:"intermediate",codeExample:"// final abstract class X {} // COMPILE ERROR"},{question:"Can an abstract class have a constructor?",shortAnswer:"Yes, abstract classes can have constructors, and they are called when a concrete subclass is instantiated.",explanation:"Constructors initialize common state. Even though you can't instantiate the abstract class directly, its constructor runs via super() from the subclass.",hint:"The constructor chain includes abstract classes.",level:"intermediate",codeExample:`abstract class Base { Base() { System.out.println("Base"); } }
class Derived extends Base { Derived() { super(); } }`},{question:"Can an abstract class have instance variables?",shortAnswer:"Yes, abstract classes can have instance variables (fields), which are inherited by subclasses.",explanation:"Unlike interfaces (which only have static final constants), abstract classes can hold mutable state that subclasses can access and modify.",hint:"This is a key difference from interfaces.",level:"basic",codeExample:"abstract class Animal { protected String name; } // allowed"},{question:"Can an abstract class have static methods?",shortAnswer:"Yes, abstract classes can have static methods with implementations.",explanation:"Static methods belong to the class itself, not instances. They are not abstract (since abstract methods cannot be static) but can be concrete static methods.",hint:"Useful for utility methods or factory methods returning subclasses.",level:"intermediate",codeExample:"abstract class Factory { static AbstractClass create() { return new Concrete(); } }"},{question:"Can an abstract class be synchronized?",shortAnswer:"The class itself cannot be marked synchronized (that's not a valid modifier for classes). Methods can be synchronized.",explanation:"synchronized is a method or block modifier, not a class modifier. Abstract methods cannot be synchronized because they have no implementation.",hint:"You can have synchronized concrete methods in an abstract class.",level:"advanced",codeExample:"abstract class A { public synchronized void concreteMethod() { } } // OK"},{question:"What is the default access modifier for an abstract method if none is specified?",shortAnswer:"Package-private (default), same as other methods.",explanation:"If you omit access modifier, it's accessible only within the same package. This is allowed for abstract methods as long as subclasses are in the same package.",hint:"Often better to use protected or public for broader accessibility.",level:"intermediate",codeExample:"abstract class A { abstract void m(); } // package-private abstract method"},{question:"Can an abstract class implement multiple interfaces?",shortAnswer:"Yes, an abstract class can implement multiple interfaces, just like concrete classes.",explanation:"The abstract class may choose to implement some interface methods and leave others abstract for subclasses to implement.",hint:"This is a powerful way to provide partial implementations.",level:"intermediate",codeExample:`interface I1 { void a(); }
interface I2 { void b(); }
abstract class C implements I1, I2 { public void a() {} } // b() remains abstract`},{question:"Can an abstract class extend a concrete class?",shortAnswer:"Yes, an abstract class can extend a concrete class. It may then override methods or add new abstract methods.",explanation:"The concrete parent provides some functionality, and the abstract child can add abstraction on top.",hint:"Useful when you want to make a normally concrete class abstract for further specialization.",level:"advanced",codeExample:`class ConcreteParent { void doIt() { } }
abstract class AbstractChild extends ConcreteParent { abstract void doMore(); }`},{question:"What happens if you try to declare an abstract method in an enum?",shortAnswer:"It's allowed, but the enum must have constant-specific class bodies implementing the method.",explanation:"Enum constants can provide their own implementations of abstract methods defined in the enum declaration.",hint:"This is an advanced pattern for strategy enums.",level:"expert",codeExample:"enum Operation { PLUS { double apply(double a, double b) { return a+b; } }, MINUS {...}; abstract double apply(double a, double b); }"},{question:"Can an abstract class have a method with the same signature as a default method in an interface?",shortAnswer:"Yes, and the class method takes precedence (class wins over interface).",explanation:"If an abstract class implements an interface with a default method, the abstract class can override it (concretely or abstractly).",hint:"Class methods always win over default interface methods.",level:"advanced",codeExample:`interface I { default void m() { } }
abstract class A implements I { public abstract void m(); } // re-abstracts`},{question:"Is it allowed to have an abstract class with no abstract methods?",shortAnswer:"Yes, an abstract class can have zero abstract methods. It simply cannot be instantiated.",explanation:"Sometimes you want to prevent instantiation of a class even though it's fully implemented. Marking it abstract serves that purpose.",hint:"Useful for utility base classes that should only be extended.",level:"intermediate",codeExample:"abstract class NoAbstractMethods { void concreteOnly() { } } // cannot instantiate"},{question:"Can you override a concrete method with an abstract method in a subclass?",shortAnswer:"Yes, but the subclass must then be declared abstract.",explanation:"You can 're-abstract' a method by overriding a concrete method with an abstract one. This forces further subclasses to implement it.",hint:"Rarely used, but allowed.",level:"expert",codeExample:`class A { void m() {} }
abstract class B extends A { abstract void m(); } // allowed, B abstract`},{question:"Can an abstract class be annotated with @FunctionalInterface?",shortAnswer:"No, @FunctionalInterface applies only to interfaces, not classes.",explanation:"Functional interfaces are a specific concept for lambda expressions. Abstract classes cannot be used as functional interfaces even if they have one abstract method.",hint:"Only interfaces can be functional interfaces.",level:"intermediate",codeExample:"// @FunctionalInterface abstract class X {} // COMPILE ERROR"},{question:"What is the rule about abstract methods and checked exceptions?",shortAnswer:"Abstract methods can declare checked exceptions. Subclasses can throw the same, a subclass, or none (if the declared exception is unchecked).",explanation:"The throws clause is part of the method contract. Subclasses cannot throw broader checked exceptions.",hint:"Same rules as overriding concrete methods that throw exceptions.",level:"advanced",codeExample:"abstract void load() throws IOException; // subclass can throw FileNotFoundException (subclass) or no exception"},{question:"Can an abstract class have a main method?",shortAnswer:"Yes, and it can be executed. The main method is static, so it doesn't require an instance.",explanation:"Even though you can't instantiate the abstract class, static methods belong to the class and can be called directly.",hint:"Useful for testing or as a launcher for subclasses.",level:"intermediate",codeExample:'abstract class Test { public static void main(String[] args) { System.out.println("Runs fine"); } }'},{question:"What happens if you try to use 'abstract' with 'native'?",shortAnswer:"It's allowed? Actually, native methods have no body (implemented in C/C++), but they are not abstract. A method can be both native and abstract? No, that's not allowed.",explanation:"native implies implementation exists elsewhere (native code), abstract implies no implementation and must be overridden. They are contradictory.",hint:"A method cannot be both native (external implementation) and abstract (no implementation).",level:"expert",codeExample:"// public abstract native void m(); // COMPILE ERROR"},{question:"Can an abstract method be generic?",shortAnswer:"Yes, abstract methods can declare type parameters.",explanation:"Type parameters can be defined at the method level, allowing subclasses to provide type-safe implementations.",hint:"Useful for abstract algorithms that work with different types.",level:"advanced",codeExample:"abstract class Processor { abstract <T> T process(T input); }"},{question:"What is the rule about abstract classes and serialization?",shortAnswer:"Abstract classes can implement Serializable. Subclasses are responsible for handling serialization appropriately.",explanation:"If an abstract class implements Serializable, all subclasses are serializable unless they explicitly prevent it.",hint:"Be careful with transient fields and custom serialization in abstract classes.",level:"expert",codeExample:"abstract class Base implements Serializable { protected transient int cache; }"},{question:"Can an abstract class have a final abstract method? (Trick question)",shortAnswer:"No, that's a contradiction. final and abstract cannot be combined on a method.",explanation:"final prevents overriding; abstract requires overriding. They cannot coexist.",hint:"The compiler will reject 'final abstract'.",level:"intermediate",codeExample:"// public final abstract void m(); // ERROR"},{question:"What is the rule about abstract classes and instanceof?",shortAnswer:"You can use instanceof with abstract class types because the actual object is always a concrete subclass.",explanation:"The instanceof operator works with any reference type, including abstract classes. It returns true if the object is an instance of a subclass.",hint:"instanceof checks the actual object type, not the reference type.",level:"intermediate",codeExample:"Animal a = new Dog(); if (a instanceof Animal) { } // true"},{question:"Can an abstract class be used as a type parameter?",shortAnswer:"Yes, abstract classes can be used as type arguments in generics.",explanation:"Generic type parameters can be bounded by abstract classes. You can have List<Animal> where Animal is abstract.",hint:"You cannot instantiate the abstract type, but you can add subclasses to the collection.",level:"advanced",codeExample:"List<Animal> list = new ArrayList<>(); list.add(new Dog()); // valid"},{question:"What is the rule about abstract methods and covariant return types?",shortAnswer:"Subclasses overriding an abstract method can use covariant return types (a subclass of the declared return type).",explanation:"This allows more specific return types in subclasses while maintaining the contract.",hint:"Valid since Java 5.",level:"advanced",codeExample:`abstract class A { abstract Object get(); }
class B extends A { @Override String get() { return ""; } } // covariant`},{question:"Can an abstract class have a nested class that is concrete?",shortAnswer:"Yes, abstract classes can have nested classes (static or inner) that are concrete.",explanation:"Nested classes are separate from the abstract nature of the outer class. They can be instantiated independently.",hint:"Useful for builders or helper classes.",level:"intermediate",codeExample:"abstract class Outer { static class Helper { } } // Helper is concrete"}],f=`// RuleViolationsDemo.java\r
// This file demonstrates common violations of abstract class rules.\r
// Each section shows an error - these will NOT compile.\r
\r
public class RuleViolationsDemo {\r
    public static void main(String[] args) {\r
        System.out.println("This file demonstrates compilation errors!");\r
    }\r
}\r
\r
// ========== VIOLATION 1: Abstract method in non-abstract class ==========\r
// ERROR: The abstract method can only be defined by an abstract class\r
class BadClass1 {\r
    public abstract void doSomething(); // COMPILE ERROR\r
}\r
\r
\r
// ========== VIOLATION 2: Trying to instantiate abstract class ==========\r
abstract class CannotInstantiate {\r
    void hello() { System.out.println("Hello"); }\r
}\r
\r
class Violation2 {\r
    void test() {\r
        // CannotInstantiate obj = new CannotInstantiate(); // COMPILE ERROR\r
        // error: Cannot instantiate the type CannotInstantiate\r
    }\r
}\r
\r
\r
// ========== VIOLATION 3: Abstract method with body ==========\r
abstract class BadClass3 {\r
    // ERROR: abstract method cannot have a body\r
    public abstract void badMethod() {\r
        System.out.println("This is not allowed");\r
    }\r
}\r
\r
\r
// ========== VIOLATION 4: Private abstract method ==========\r
abstract class BadClass4 {\r
    // ERROR: illegal combination of modifiers: abstract and private\r
    private abstract void hidden(); // COMPILE ERROR\r
}\r
\r
\r
// ========== VIOLATION 5: Static abstract method ==========\r
abstract class BadClass5 {\r
    // ERROR: illegal combination of modifiers: abstract and static\r
    public static abstract void staticAbstract(); // COMPILE ERROR\r
}\r
\r
\r
// ========== VIOLATION 6: Final abstract method ==========\r
abstract class BadClass6 {\r
    // ERROR: illegal combination of modifiers: abstract and final\r
    public final abstract void cantOverride(); // COMPILE ERROR\r
}\r
\r
\r
// ========== VIOLATION 7: Subclass not implementing abstract methods ==========\r
abstract class Parent {\r
    public abstract void method1();\r
    public abstract void method2();\r
}\r
\r
// ERROR: The type Child must implement the inherited abstract method Parent.method1()\r
class Child extends Parent {\r
    // Only implements method1, forgot method2\r
    public void method1() { }\r
    // Missing method2() → COMPILE ERROR\r
}\r
\r
\r
// ========== VIOLATION 8: Final abstract class ==========\r
// ERROR: illegal combination of modifiers: abstract and final\r
final abstract class BadClass8 { // COMPILE ERROR\r
    void someMethod() { }\r
}\r
`,g=`// AbstractClassRules.java\r
// Demonstrates all the correct ways to use abstract classes and methods\r
\r
// Rule 1: If a class has an abstract method, it MUST be abstract\r
abstract class CorrectAbstractClass {\r
    // Abstract method - no body, ends with semicolon\r
    public abstract void performAction();\r
    \r
    // Concrete method - allowed in abstract class\r
    public void log(String message) {\r
        System.out.println("[LOG] " + message);\r
    }\r
    \r
    // Protected abstract method - allowed\r
    protected abstract void internalTask();\r
    \r
    // Abstract method with parameters and return type\r
    public abstract int calculate(int a, int b);\r
}\r
\r
// Rule 2: Cannot instantiate abstract class directly\r
// CorrectAbstractClass obj = new CorrectAbstractClass(); // ERROR - can't do this\r
\r
// Rule 3: Subclass must implement ALL abstract methods (unless subclass is also abstract)\r
class ConcreteImplementation extends CorrectAbstractClass {\r
    @Override\r
    public void performAction() {\r
        System.out.println("Action performed!");\r
    }\r
    \r
    @Override\r
    protected void internalTask() {\r
        System.out.println("Internal task done");\r
    }\r
    \r
    @Override\r
    public int calculate(int a, int b) {\r
        return a + b;\r
    }\r
}\r
\r
// Rule 4: Abstract class can have constructors\r
abstract class Animal {\r
    protected String name;\r
    \r
    // Constructor - allowed and useful\r
    public Animal(String name) {\r
        this.name = name;\r
        System.out.println("Animal created: " + name);\r
    }\r
    \r
    public abstract void makeSound();\r
}\r
\r
class Dog extends Animal {\r
    public Dog(String name) {\r
        super(name);  // Calling abstract class constructor\r
    }\r
    \r
    @Override\r
    public void makeSound() {\r
        System.out.println(name + " says: Woof!");\r
    }\r
}\r
\r
// Rule 5: Abstract class can have fields (including non-final)\r
abstract class Counter {\r
    protected int count = 0;\r
    \r
    public abstract void increment();\r
    \r
    public int getCount() {\r
        return count;\r
    }\r
}\r
\r
class ClickCounter extends Counter {\r
    @Override\r
    public void increment() {\r
        count++;\r
    }\r
}\r
\r
// Rule 6: Abstract class can have static methods\r
abstract class Utility {\r
    public static void printHelp() {\r
        System.out.println("This is an abstract utility class");\r
    }\r
    \r
    public abstract void doWork();\r
}\r
\r
// Rule 7: Abstract class can have main method (useful for testing)\r
abstract class TestableAbstract {\r
    public abstract void run();\r
    \r
    public static void main(String[] args) {\r
        System.out.println("This runs even though class is abstract!");\r
        // Cannot create instance, but static method works\r
    }\r
}\r
\r
public class AbstractClassRules {\r
    public static void main(String[] args) {\r
        // Proper usage: instantiate concrete subclass\r
        ConcreteImplementation obj = new ConcreteImplementation();\r
        obj.performAction();\r
        obj.log("Test message");\r
        System.out.println("Calculate: " + obj.calculate(5, 3));\r
        \r
        Dog myDog = new Dog("Buddy");\r
        myDog.makeSound();\r
        \r
        ClickCounter counter = new ClickCounter();\r
        counter.increment();\r
        counter.increment();\r
        System.out.println("Count: " + counter.getCount());\r
        \r
        // Calling static method from abstract class\r
        Utility.printHelp();\r
    }\r
}`,v=`// ConstructorRulesDemo.java\r
// Demonstrates constructor rules in abstract classes\r
\r
abstract class BaseEntity {\r
    private int id;\r
    private String name;\r
    \r
    // Abstract class constructor - can have parameters\r
    public BaseEntity(int id, String name) {\r
        this.id = id;\r
        this.name = name;\r
        System.out.println("BaseEntity constructor called: " + name);\r
    }\r
    \r
    // No-arg constructor also allowed\r
    public BaseEntity() {\r
        this(0, "Unknown");\r
    }\r
    \r
    public abstract void display();\r
    \r
    public int getId() { return id; }\r
    public String getName() { return name; }\r
}\r
\r
abstract class MiddleLayer extends BaseEntity {\r
    private String department;\r
    \r
    public MiddleLayer(int id, String name, String department) {\r
        super(id, name);  // Must call super constructor explicitly if no default\r
        this.department = department;\r
        System.out.println("MiddleLayer constructor called");\r
    }\r
    \r
    // Can add more abstract methods\r
    public abstract String getDepartmentInfo();\r
}\r
\r
class ConcreteEntity extends MiddleLayer {\r
    private double salary;\r
    \r
    public ConcreteEntity(int id, String name, String department, double salary) {\r
        super(id, name, department);  // Chain up the constructor call\r
        this.salary = salary;\r
        System.out.println("ConcreteEntity constructor called");\r
    }\r
    \r
    @Override\r
    public void display() {\r
        System.out.println("ID: " + getId() + ", Name: " + getName() + \r
                           ", Dept: " + getDepartmentInfo() + ", Salary: " + salary);\r
    }\r
    \r
    @Override\r
    public String getDepartmentInfo() {\r
        return "Department: " + (super.getName() != null ? "Active" : "Inactive");\r
    }\r
}\r
\r
// Abstract class with multiple constructors\r
abstract class Logger {\r
    private String prefix;\r
    \r
    public Logger() {\r
        this("DEFAULT");\r
    }\r
    \r
    public Logger(String prefix) {\r
        this.prefix = prefix;\r
    }\r
    \r
    public abstract void log(String message);\r
    \r
    protected String getPrefix() {\r
        return prefix;\r
    }\r
}\r
\r
class FileLogger extends Logger {\r
    private String filename;\r
    \r
    public FileLogger(String filename) {\r
        super("FILE");  // Choose which super constructor to call\r
        this.filename = filename;\r
    }\r
    \r
    public FileLogger(String prefix, String filename) {\r
        super(prefix);\r
        this.filename = filename;\r
    }\r
    \r
    @Override\r
    public void log(String message) {\r
        System.out.println("[" + getPrefix() + "] Writing to " + filename + ": " + message);\r
    }\r
}\r
\r
public class ConstructorRulesDemo {\r
    public static void main(String[] args) {\r
        System.out.println("=== Constructor Chain Demo ===");\r
        ConcreteEntity emp = new ConcreteEntity(101, "Abhronila", "Engineering", 75000);\r
        emp.display();\r
        \r
        System.out.println("\\n=== Multiple Constructors ===");\r
        FileLogger logger1 = new FileLogger("app.log");\r
        logger1.log("Application started");\r
        \r
        FileLogger logger2 = new FileLogger("CUSTOM", "debug.log");\r
        logger2.log("Debug message");\r
        \r
        // Important: You cannot call new on abstract class\r
        // Logger l = new Logger(); // ERROR\r
    }\r
}`,w=()=>{const[r,i]=a.useState(!1);return e.jsxs("div",{className:"min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-gray-100 py-12 px-4 sm:px-6 lg:px-8",children:[e.jsx("style",{children:`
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
        @keyframes softGlow {
          0%, 100% { filter: drop-shadow(0 0 2px rgba(59,130,246,0)); }
          50% { filter: drop-shadow(0 0 8px rgba(59,130,246,0.5)); }
        }
        @keyframes borderPulse {
          0%, 100% { border-color: rgba(168,85,247,0.3); }
          50% { border-color: rgba(168,85,247,0.8); }
        }
        .animate-fadeSlideUp {
          animation: fadeSlideUp 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
        }
        .animate-softGlow {
          animation: softGlow 3s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-fadeSlideUp, .animate-softGlow {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}),e.jsx("div",{className:"max-w-5xl mx-auto animate-fadeSlideUp",children:e.jsxs("div",{className:"text-center mb-12",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-indigo-400",children:"Rules for Abstract Classes"}),e.jsx("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 mt-4 max-w-2xl mx-auto leading-relaxed",children:"The commandments of abstraction — what you can and cannot do with abstract classes and methods."})]})}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-12",children:[e.jsxs("section",{className:"bg-white/60 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 animate-fadeSlideUp",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-purple-500 pl-4 mb-4",children:"Why Rules Matter"}),e.jsxs("div",{className:"space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed",children:[e.jsx("p",{children:"Abstract classes and methods follow strict rules enforced by the Java compiler. Understanding these rules prevents errors and helps you design robust inheritance hierarchies. Let's explore each rule with examples and common pitfalls."}),e.jsx("div",{className:"bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg mt-3",children:e.jsxs("p",{className:"italic",children:["✨ ",e.jsx("strong",{children:"Teacher's insight:"}),` Students often ask "Why can't I do X with abstract classes?" The answer is usually about preventing ambiguity or enforcing complete implementation. Think of these rules as guardrails that keep your code safe and predictable.`]})})]})]}),e.jsxs("section",{className:"bg-white/60 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 animate-fadeSlideUp",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-indigo-500 pl-4 mb-4",children:"The 7 Golden Rules of Abstract Classes"}),e.jsx("div",{className:"flex justify-center my-4",children:e.jsx("svg",{viewBox:"0 0 800 500",className:"w-full max-w-4xl h-auto","aria-label":"Abstract class rules diagram",children:e.jsxs("g",{transform:"translate(20, 20)",children:[e.jsxs("g",{transform:"translate(0, 0)",children:[e.jsx("rect",{x:"0",y:"0",width:"240",height:"70",rx:"10",fill:"#1e1b4b",className:"dark:fill-gray-800 fill-indigo-50",stroke:"#818cf8",strokeWidth:"1.5"}),e.jsx("text",{x:"15",y:"25",fill:"#c7d2fe",fontSize:"12",fontWeight:"bold",children:"Rule 1"}),e.jsx("text",{x:"15",y:"45",fill:"#e0e7ff",fontSize:"11",children:"If a class has ≥1 abstract method,"}),e.jsx("text",{x:"15",y:"60",fill:"#fca5a5",fontSize:"11",fontWeight:"bold",children:"→ class MUST be abstract"})]}),e.jsxs("g",{transform:"translate(260, 0)",children:[e.jsx("rect",{x:"0",y:"0",width:"240",height:"70",rx:"10",fill:"#1e1b4b",className:"dark:fill-gray-800 fill-indigo-50",stroke:"#818cf8",strokeWidth:"1.5"}),e.jsx("text",{x:"15",y:"25",fill:"#c7d2fe",fontSize:"12",fontWeight:"bold",children:"Rule 2"}),e.jsx("text",{x:"15",y:"45",fill:"#e0e7ff",fontSize:"11",children:"Cannot instantiate abstract class"}),e.jsx("text",{x:"15",y:"60",fill:"#fca5a5",fontSize:"11",fontWeight:"bold",children:"→ new AbstractClass() ❌"})]}),e.jsxs("g",{transform:"translate(520, 0)",children:[e.jsx("rect",{x:"0",y:"0",width:"240",height:"70",rx:"10",fill:"#1e1b4b",className:"dark:fill-gray-800 fill-indigo-50",stroke:"#818cf8",strokeWidth:"1.5"}),e.jsx("text",{x:"15",y:"25",fill:"#c7d2fe",fontSize:"12",fontWeight:"bold",children:"Rule 3"}),e.jsx("text",{x:"15",y:"45",fill:"#e0e7ff",fontSize:"11",children:"Abstract methods: no body"}),e.jsx("text",{x:"15",y:"60",fill:"#fca5a5",fontSize:"11",fontWeight:"bold",children:"→ ends with ; not "})]}),e.jsxs("g",{transform:"translate(0, 90)",children:[e.jsx("rect",{x:"0",y:"0",width:"240",height:"70",rx:"10",fill:"#1e1b4b",className:"dark:fill-gray-800 fill-indigo-50",stroke:"#818cf8",strokeWidth:"1.5"}),e.jsx("text",{x:"15",y:"25",fill:"#c7d2fe",fontSize:"12",fontWeight:"bold",children:"Rule 4"}),e.jsx("text",{x:"15",y:"45",fill:"#e0e7ff",fontSize:"11",children:"Abstract method cannot be"}),e.jsx("text",{x:"15",y:"60",fill:"#fca5a5",fontSize:"11",fontWeight:"bold",children:"→ private, static, final"})]}),e.jsxs("g",{transform:"translate(260, 90)",children:[e.jsx("rect",{x:"0",y:"0",width:"240",height:"70",rx:"10",fill:"#1e1b4b",className:"dark:fill-gray-800 fill-indigo-50",stroke:"#818cf8",strokeWidth:"1.5"}),e.jsx("text",{x:"15",y:"25",fill:"#c7d2fe",fontSize:"12",fontWeight:"bold",children:"Rule 5"}),e.jsx("text",{x:"15",y:"45",fill:"#e0e7ff",fontSize:"11",children:"Abstract class can have"}),e.jsx("text",{x:"15",y:"60",fill:"#86efac",fontSize:"11",fontWeight:"bold",children:"→ constructors, fields, concrete methods"})]}),e.jsxs("g",{transform:"translate(520, 90)",children:[e.jsx("rect",{x:"0",y:"0",width:"240",height:"70",rx:"10",fill:"#1e1b4b",className:"dark:fill-gray-800 fill-indigo-50",stroke:"#818cf8",strokeWidth:"1.5"}),e.jsx("text",{x:"15",y:"25",fill:"#c7d2fe",fontSize:"12",fontWeight:"bold",children:"Rule 6"}),e.jsx("text",{x:"15",y:"45",fill:"#e0e7ff",fontSize:"11",children:"Subclass must implement ALL"}),e.jsx("text",{x:"15",y:"60",fill:"#fca5a5",fontSize:"11",fontWeight:"bold",children:"→ abstract methods (or be abstract)"})]}),e.jsxs("g",{transform:"translate(130, 180)",children:[e.jsx("rect",{x:"0",y:"0",width:"500",height:"70",rx:"10",fill:"#1e1b4b",className:"dark:fill-gray-800 fill-indigo-50",stroke:"#f472b6",strokeWidth:"2",strokeDasharray:"6 3"}),e.jsx("text",{x:"250",y:"25",textAnchor:"middle",fill:"#fbcfe8",fontSize:"12",fontWeight:"bold",children:"Rule 7 (The Big One)"}),e.jsx("text",{x:"250",y:"45",textAnchor:"middle",fill:"#e0e7ff",fontSize:"11",children:"Abstract class CANNOT be final"}),e.jsx("text",{x:"250",y:"60",textAnchor:"middle",fill:"#fca5a5",fontSize:"11",fontWeight:"bold",children:"→ final prevents inheritance, abstract requires it"})]})]})})}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-center text-sm text-gray-600 dark:text-gray-400 mt-4",children:[e.jsxs("div",{className:"p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-all",children:["🚫 ",e.jsx("span",{className:"font-medium",children:"No instantiation"})]}),e.jsxs("div",{className:"p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-all",children:["📝 ",e.jsx("span",{className:"font-medium",children:"No method body"})]}),e.jsxs("div",{className:"p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-all",children:["🔒 ",e.jsx("span",{className:"font-medium",children:"No private/static/final abstract"})]}),e.jsxs("div",{className:"p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-all",children:["🏗️ ",e.jsx("span",{className:"font-medium",children:"Constructors allowed"})]})]})]}),e.jsxs("section",{className:"bg-white/60 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 animate-fadeSlideUp",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-red-500 pl-4 mb-4",children:"Rules in Action (What Breaks & What Works)"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:"Let's see code that violates rules and the correct way to follow them:"}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(t,{fileModule:f,title:"RuleViolationsDemo.java (What NOT to do)",highlightLines:[5,6,9,10,13,14,17,18]}),e.jsx(t,{fileModule:g,title:"AbstractClassRules.java (Correct Usage)",highlightLines:[5,6,7,10,11,12,15,16]}),e.jsx(t,{fileModule:v,title:"ConstructorRulesDemo.java",highlightLines:[8,9,10,14,15,18,19]})]}),e.jsx("div",{className:"mt-4 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg",children:e.jsxs("p",{className:"text-sm",children:["⚠️ ",e.jsx("strong",{children:"Compiler Errors to Remember:"}),' "Illegal combination of modifiers", "Cannot instantiate the type", "The type must be abstract", "Missing method body".']})})]}),e.jsxs("section",{className:"bg-white/60 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 animate-fadeSlideUp",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-green-500 pl-4 mb-4",children:"Quick Reference: Allowed vs Forbidden"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"min-w-full text-sm text-left text-gray-700 dark:text-gray-300",children:[e.jsx("thead",{className:"text-xs uppercase bg-gray-100 dark:bg-gray-700",children:e.jsxs("tr",{children:[e.jsx("th",{className:"px-4 py-3",children:"Modifier / Feature"}),e.jsx("th",{className:"px-4 py-3",children:"Abstract Class"}),e.jsx("th",{className:"px-4 py-3",children:"Abstract Method"})]})}),e.jsxs("tbody",{className:"divide-y divide-gray-200 dark:divide-gray-700",children:[e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-800/50",children:[e.jsx("td",{className:"px-4 py-2",children:"public"}),e.jsx("td",{className:"px-4 py-2 text-green-600",children:"✓"}),e.jsx("td",{className:"px-4 py-2 text-green-600",children:"✓"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-800/50",children:[e.jsx("td",{className:"px-4 py-2",children:"protected"}),e.jsx("td",{className:"px-4 py-2 text-green-600",children:"✓"}),e.jsx("td",{className:"px-4 py-2 text-green-600",children:"✓"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-800/50",children:[e.jsx("td",{className:"px-4 py-2",children:"private"}),e.jsx("td",{className:"px-4 py-2 text-green-600",children:"✓ (fields/methods)"}),e.jsx("td",{className:"px-4 py-2 text-red-600",children:"❌"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-800/50",children:[e.jsx("td",{className:"px-4 py-2",children:"static"}),e.jsx("td",{className:"px-4 py-2 text-green-600",children:"✓"}),e.jsx("td",{className:"px-4 py-2 text-red-600",children:"❌"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-800/50",children:[e.jsx("td",{className:"px-4 py-2",children:"final"}),e.jsx("td",{className:"px-4 py-2 text-red-600",children:"❌ (class)"}),e.jsx("td",{className:"px-4 py-2 text-red-600",children:"❌"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-800/50",children:[e.jsx("td",{className:"px-4 py-2",children:"synchronized"}),e.jsx("td",{className:"px-4 py-2 text-green-600",children:"✓ (methods)"}),e.jsx("td",{className:"px-4 py-2 text-red-600",children:"❌"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-800/50",children:[e.jsx("td",{className:"px-4 py-2",children:"Constructors"}),e.jsx("td",{className:"px-4 py-2 text-green-600",children:"✓"}),e.jsx("td",{className:"px-4 py-2",children:"N/A"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-800/50",children:[e.jsx("td",{className:"px-4 py-2",children:"Instance fields"}),e.jsx("td",{className:"px-4 py-2 text-green-600",children:"✓"}),e.jsx("td",{className:"px-4 py-2",children:"N/A"})]})]})]})})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeSlideUp",children:[e.jsxs("div",{className:"bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 rounded-xl p-5 border border-yellow-200 dark:border-yellow-800 hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-semibold flex items-center gap-2",children:"💎 Tips & Tricks"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 mt-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["Use ",e.jsx("strong",{children:"@Override annotation"})," when implementing abstract methods — the compiler will catch signature mismatches."]}),e.jsx("li",{children:`If you see "The type X must implement inherited abstract method", you've missed an implementation.`}),e.jsxs("li",{children:["Abstract classes can have ",e.jsx("strong",{children:"main()"})," — useful for testing subclasses."]}),e.jsxs("li",{children:["Remember: ",e.jsx("strong",{children:"abstract"})," ≠ ",e.jsx("strong",{children:"interface"})," — abstract classes can hold state."]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 rounded-xl p-5 border border-red-200 dark:border-red-800 hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-semibold flex items-center gap-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 mt-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting the abstract keyword on class"})," when it has abstract methods → compiler error."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Trying to instantiate abstract class"})," with ",e.jsx("code",{children:"new"})," → error."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using private abstract method"}),' → "illegal combination of modifiers".']}),e.jsxs("li",{children:[e.jsx("strong",{children:"Declaring abstract method in non-abstract class"}),' → "The abstract method can only be defined by an abstract class".']})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeSlideUp",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md border-l-4 border-green-500",children:[e.jsx("h3",{className:"text-xl font-semibold",children:"✅ Best Practices"}),e.jsxs("ul",{className:"space-y-2 mt-2 text-gray-700 dark:text-gray-300 list-disc list-inside",children:[e.jsxs("li",{children:["Always mark your abstract class as ",e.jsx("code",{children:"abstract"})," — even if it has no abstract methods (prevents instantiation)."]}),e.jsx("li",{children:"Document which methods are abstract and why."}),e.jsx("li",{children:"Keep abstract methods few and focused — too many indicate a design issue."}),e.jsxs("li",{children:["Use ",e.jsx("code",{children:"protected"})," abstract methods when only subclasses should implement them."]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md border-l-4 border-blue-500",children:[e.jsx("h3",{className:"text-xl font-semibold",children:"📋 Mini Checklist"}),e.jsxs("ul",{className:"space-y-2 mt-2 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"✔️ Does every abstract method have a semicolon (no body)?"}),e.jsx("li",{children:"✔️ Is the class marked abstract if it has any abstract method?"}),e.jsx("li",{children:"✔️ Are all abstract methods implemented in concrete subclasses?"}),e.jsx("li",{children:"✔️ Did I avoid private/static/final on abstract methods?"})]})]})]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800/60 rounded-xl p-5 border-l-8 border-indigo-400 animate-fadeSlideUp",children:[e.jsx("h3",{className:"font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-2",children:"🧠 Think about..."}),e.jsx("p",{className:"italic text-gray-700 dark:text-gray-300 mt-1",children:"Why can't an abstract method be static? Consider: static methods belong to the class and are not inherited polymorphically. An abstract method expects runtime polymorphism — they conflict by design."}),e.jsxs("p",{className:"text-sm text-gray-500 mt-2",children:["Try removing the ",e.jsx("code",{children:"abstract"})," keyword from the class but keep an abstract method. What error do you get? That's Rule #1 in action."]})]}),e.jsx("div",{className:"animate-fadeSlideUp",children:e.jsx(s,{title:"Rules for Abstract Classes - FAQs",questions:y})}),e.jsx("div",{className:"animate-fadeSlideUp mt-8",children:e.jsx(n,{note:"Rules can be dry, but turn them into a 'spot the violation' game. Show students broken code and ask them to identify which rule is violated. The 7 rules poster (SVG) can be printed or used as a reference. Emphasize that these rules exist to prevent ambiguity — Java forces you to be explicit about incomplete classes."})})]})]})},z=Object.freeze(Object.defineProperty({__proto__:null,default:w},Symbol.toStringTag,{value:"Module"})),j=[{question:"What is the primary benefit of using an abstract class in an inheritance hierarchy?",shortAnswer:"It allows code reuse while enforcing that subclasses implement specific behaviors.",explanation:"Abstract classes provide common fields and methods (reuse) and declare abstract methods that force subclasses to provide their own implementations.",hint:"Think of a template with both shared and customizable parts.",level:"basic",codeExample:"abstract class Shape { String color; abstract double area(); } // common field, abstract method"},{question:"How does inheritance with abstract classes support polymorphism?",shortAnswer:"You can treat any subclass instance as the abstract superclass type, calling abstract methods that execute subclass-specific implementations.",explanation:"Polymorphism allows a reference of the abstract class type to refer to any subclass object, and the correct overridden method is called at runtime.",hint:"Animal a = new Dog(); a.sound(); // calls Dog's sound()",level:"intermediate",codeExample:"Employee emp = new FullTimeEmployee(); emp.calculateSalary(); // polymorphic call"},{question:"Can an abstract class inherit from another abstract class?",shortAnswer:"Yes, and the child abstract class may choose to implement some or none of the parent's abstract methods.",explanation:"This creates a hierarchy of abstraction, where each level can become more concrete or add new abstract methods.",hint:"Like Animal → Mammal → Canine, each can be abstract.",level:"intermediate",codeExample:`abstract class A { abstract void a(); }
abstract class B extends A { } // B is abstract, a() still abstract`},{question:"What happens if a concrete class extends an abstract class but doesn't implement all abstract methods?",shortAnswer:"Compiler error: 'The type must implement the inherited abstract method'.",explanation:"Concrete classes must provide implementations for all inherited abstract methods. Otherwise, they would be incomplete.",hint:"You'll get a clear error message listing the missing methods.",level:"basic",codeExample:`abstract class A { abstract void m(); }
class B extends A { } // ERROR`},{question:"Can an abstract class have a method that calls its own abstract methods?",shortAnswer:"Yes, this is the Template Method pattern, where a concrete method in the abstract class defines an algorithm using abstract steps.",explanation:"The abstract class can provide a skeleton algorithm (concrete method) that calls abstract methods, which subclasses implement.",hint:"This ensures the algorithm structure is consistent while allowing variations.",level:"advanced",codeExample:"abstract class Game { final void play() { start(); playTurn(); end(); } abstract void start(); abstract void playTurn(); abstract void end(); }"},{question:"What is the difference between inheriting from an abstract class vs. a concrete class?",shortAnswer:"An abstract class may have incomplete methods (abstract), forcing you to implement them, while a concrete class is complete.",explanation:"Abstract classes are designed for extension and force subclasses to complete the implementation. Concrete classes may be extended optionally.",hint:"Abstract classes say 'you must fill in the blanks'; concrete classes say 'use as is or override'.",level:"intermediate",codeExample:`abstract class A { abstract void m(); } // must override
class B { void m() {} } // optional override`},{question:"How does inheritance with abstract classes help with the Open/Closed Principle?",shortAnswer:"It allows you to add new subclasses without modifying existing code that uses the abstract superclass.",explanation:"The abstract class defines a stable interface. New functionality can be added by creating new subclasses, keeping existing code closed for modification.",hint:"You can add a new Employee type (e.g., Contractor) without changing payroll processing code.",level:"expert",codeExample:`// Existing code works with any new Employee subclass
void processPayroll(Employee e) { e.calculateSalary(); }`},{question:"Can an abstract class inherit from a concrete class?",shortAnswer:"Yes, an abstract class can extend a concrete class, adding abstract methods or overriding concrete ones.",explanation:"This allows you to take a fully implemented class and make it abstract for further specialization.",hint:"Useful when you want to force additional methods in subclasses of an existing concrete class.",level:"advanced",codeExample:`class Concrete { void doIt() {} }
abstract class Abstract extends Concrete { abstract void doMore(); }`},{question:"What is the role of constructors in an abstract class inheritance chain?",shortAnswer:"Each abstract class constructor initializes its own fields and is called via super() from the subclass constructor.",explanation:"Constructors in abstract classes are called in order from the top of the hierarchy down to the concrete class.",hint:"Even though you can't instantiate the abstract class, its constructor still runs.",level:"intermediate",codeExample:`abstract class A { A() { System.out.println("A"); } }
class B extends A { B() { super(); } }`},{question:"How does method overriding work with abstract methods in a multi-level hierarchy?",shortAnswer:"An abstract method can be overridden at any level. A subclass can provide an implementation, and further subclasses can override it again.",explanation:"The first concrete class in the hierarchy must implement all abstract methods, but subclasses can override those implementations.",hint:"Abstract methods can be implemented and then overridden like any other method.",level:"intermediate",codeExample:`abstract class A { abstract void m(); }
abstract class B extends A { void m() {} } // implements
class C extends B { void m() {} } // overrides`},{question:"Can you have a class that extends an abstract class and also implements an interface?",shortAnswer:"Yes, a class can extend one abstract class and implement multiple interfaces.",explanation:"Java supports single inheritance for classes (abstract or concrete) but multiple interface implementation.",hint:"The extends clause must come before implements.",level:"intermediate",codeExample:"class Concrete extends AbstractClass implements Interface1, Interface2 { }"},{question:"What is the 'is-a' relationship test for abstract class inheritance?",shortAnswer:"If you can say 'subclass IS-A superclass' in a meaningful way, inheritance is appropriate.",explanation:"For example, 'Dog IS-A Animal' makes sense. 'Car IS-A Engine' does not (Car HAS-A Engine). Abstract classes are for IS-A relationships.",hint:"If it's more 'has-a' or 'uses-a', consider composition instead.",level:"basic",codeExample:`// Good: class Dog extends Animal {}
// Bad: class Car extends Engine {}`},{question:"How do you access an overridden abstract method implementation from a superclass?",shortAnswer:"Use 'super.methodName()' inside the subclass method to call the superclass version (if the superclass provided a concrete implementation).",explanation:"If an abstract method was implemented at some level, you can call super.method() to invoke that implementation.",hint:"Only works if the superclass actually has a concrete implementation.",level:"intermediate",codeExample:`class A { void m() { System.out.println("A"); } }
class B extends A { void m() { super.m(); System.out.println("B"); } }`},{question:"What is the difference between abstract class inheritance and interface implementation?",shortAnswer:"Abstract classes can hold state (fields) and provide partial implementation; interfaces (before Java 8) had only abstract methods and constants.",explanation:"Since Java 8, interfaces have default methods, but still cannot have instance fields (except static final). Abstract classes are better when sharing state.",hint:"Use abstract class for 'is-a' with shared code; use interface for 'can-do' capabilities.",level:"intermediate",codeExample:`abstract class Animal { String name; } // state
interface Flyable { void fly(); } // capability`},{question:"How does inheritance with abstract classes affect testing?",shortAnswer:"You can test the abstract class's concrete methods by creating a test-specific subclass that implements abstract methods.",explanation:"Abstract classes can be tested by creating a mock subclass or using anonymous classes in tests.",hint:"Use anonymous inner classes or mocking frameworks (Mockito) to test abstract classes.",level:"expert",codeExample:"new AbstractClass() { void abstractMethod() { } }.concreteMethod(); // test"},{question:"Can an abstract class be used as a reference type for a collection?",shortAnswer:"Yes, you can create collections (List, Set, Map) of the abstract class type and store any subclass instances.",explanation:"This is a powerful use of polymorphism with inheritance.",hint:"List<Shape> shapes = new ArrayList<>(); shapes.add(new Circle()); shapes.add(new Rectangle());",level:"intermediate",codeExample:"List<Employee> payroll = new ArrayList<>(); payroll.add(new FullTimeEmployee()); payroll.add(new Contractor());"},{question:"What is the 'template method' pattern and how does it use abstract class inheritance?",shortAnswer:"A pattern where an abstract class defines the skeleton of an algorithm in a concrete method, calling abstract methods for variable steps.",explanation:"The template method is often final to prevent subclasses from altering the algorithm structure. Subclasses implement the abstract steps.",hint:"Common in frameworks: JUnit's setUp(), tearDown() are hook methods called by template.",level:"advanced",codeExample:"abstract class Recipe { final void cook() { boil(); addIngredients(); simmer(); } abstract void addIngredients(); }"},{question:"How does inheritance with abstract classes support the Dependency Inversion Principle?",shortAnswer:"High-level modules depend on the abstract class (abstraction), not concrete subclasses, allowing easy substitution.",explanation:"By coding to the abstract class, you decouple high-level logic from low-level implementation details.",hint:"Your service class should depend on 'PaymentProcessor' abstract class, not 'StripeProcessor'.",level:"expert",codeExample:"class OrderService { private PaymentProcessor processor; } // depends on abstraction"},{question:"Can you override a concrete method from an abstract class and make it abstract?",shortAnswer:"Yes, you can override a concrete method with an abstract one, but the subclass must then be abstract.",explanation:"This 're-abstraction' forces further subclasses to provide an implementation.",hint:"Rare but useful in deep hierarchies where a middle class wants to force more specific behavior.",level:"expert",codeExample:`class A { void m() {} }
abstract class B extends A { abstract void m(); } // re-abstracted`},{question:"How do you prevent a subclass from modifying a concrete method in an abstract class?",shortAnswer:"Declare the method as final in the abstract class.",explanation:"Final methods cannot be overridden by subclasses, ensuring the behavior remains consistent.",hint:"Use final for template methods to preserve algorithm structure.",level:"intermediate",codeExample:"abstract class A { final void template() { ... } } // cannot be overridden"},{question:"What is the difference between inheritance and composition when using abstract classes?",shortAnswer:"Inheritance is 'is-a' (Dog extends Animal), composition is 'has-a' (Car has Engine). Abstract classes support inheritance.",explanation:"Favor composition over inheritance when the relationship is not a clear 'is-a'. Abstract classes encourage inheritance, so use them appropriately.",hint:"If you find yourself inheriting just to reuse a method, composition might be better.",level:"advanced",codeExample:`// Inheritance: class Dog extends Animal {}
// Composition: class Dog { private Leg leg; }`},{question:"How does Java's single inheritance limitation affect abstract classes?",shortAnswer:"A class can extend only one abstract class (or any class), but can implement multiple interfaces.",explanation:"This limitation means abstract classes should be used for primary classification, while interfaces add secondary capabilities.",hint:"Choose abstract class for the main 'type' of your object.",level:"intermediate",codeExample:"class Student extends Person implements Playable, Studyable { }"},{question:"Can an abstract class have a method that returns an instance of itself?",shortAnswer:"Yes, an abstract class can have methods that return its own type (or a subtype), useful for factory or builder patterns.",explanation:"The return type can be the abstract class, and concrete subclasses return instances of themselves.",hint:"Common in fluent APIs and builder patterns.",level:"advanced",codeExample:`abstract class Builder { abstract Builder addPart(); }
class ConcreteBuilder extends Builder { Builder addPart() { return this; } }`},{question:"What happens if you have two abstract classes in the inheritance chain both declaring the same abstract method?",shortAnswer:"No problem. The method remains abstract until a concrete class implements it.",explanation:"The most specific declaration doesn't cause conflict; the method just needs to be implemented once in a concrete subclass.",hint:"The method signature is the same, so one implementation satisfies all.",level:"intermediate",codeExample:`abstract class A { abstract void m(); }
abstract class B extends A { } // m() still abstract`},{question:"How does inheritance with abstract classes affect serialization?",shortAnswer:"If an abstract class implements Serializable, all subclasses are serializable unless they override to prevent it.",explanation:"The abstract class can define serialVersionUID and handle serialization of its fields. Subclasses inherit serialization behavior.",hint:"Be careful with transient fields in abstract classes.",level:"expert",codeExample:"abstract class Base implements Serializable { protected transient int cache; }"},{question:"Can an abstract class be used with the 'instanceof' operator?",shortAnswer:"Yes, instanceof works with abstract class types because the actual object is always a concrete subclass.",explanation:"The operator checks the actual object's type against the abstract class, returning true if it's a subclass instance.",hint:"Useful for type checks in polymorphic code.",level:"intermediate",codeExample:"if (employee instanceof FullTimeEmployee) { ... }"},{question:"What is the 'factory method' pattern and how does it relate to abstract class inheritance?",shortAnswer:"A pattern where an abstract class declares a factory method (often abstract) that subclasses override to create specific objects.",explanation:"The abstract class may call its own abstract factory method to create objects, allowing subclasses to control instantiation.",hint:"Common in frameworks where the framework calls hooks to create objects.",level:"expert",codeExample:"abstract class Document { abstract Printer createPrinter(); void print() { createPrinter().print(); } }"},{question:"How does method hiding work with static methods in abstract class inheritance?",shortAnswer:"Static methods are hidden, not overridden. If a subclass defines a static method with the same signature, it hides the parent's method.",explanation:"Static methods belong to the class, not instances. The method called depends on the reference type, not the object type.",hint:"Avoid using static methods in inheritance hierarchies.",level:"advanced",codeExample:`abstract class A { static void m() { } }
class B extends A { static void m() { } } // hides, not overrides`},{question:"Can you cast from an abstract class type to a subclass type?",shortAnswer:"Yes, downcasting is allowed if the object actually is an instance of that subclass, but it may throw ClassCastException.",explanation:"Use instanceof before downcasting to avoid runtime exceptions.",hint:"Downcasting is sometimes necessary to access subclass-specific methods.",level:"intermediate",codeExample:"if (animal instanceof Dog) { Dog d = (Dog) animal; d.bark(); }"},{question:"What is the 'Hollywood Principle' and how does abstract class inheritance support it?",shortAnswer:"Don't call us, we'll call you. Abstract classes define hooks that the framework calls, allowing subclasses to plug in behavior.",explanation:"The abstract class (framework) controls the flow and calls abstract methods implemented by subclasses.",hint:"Template Method pattern is an example: framework calls your overrides.",level:"expert",codeExample:"// Framework: abstract class GameLoop { final void run() { init(); while(true) update(); } abstract void init(); abstract void update(); }"}],S=`// InheritanceDemo.java\r
// Demonstrates how abstract classes enable powerful inheritance hierarchies\r
\r
// Abstract base class\r
abstract class Employee {\r
    protected String name;\r
    protected int id;\r
    \r
    public Employee(String name, int id) {\r
        this.name = name;\r
        this.id = id;\r
        System.out.println("Employee constructor called for " + name);\r
    }\r
    \r
    // Concrete method - shared by all subclasses\r
    public String getName() {\r
        return name;\r
    }\r
    \r
    public int getId() {\r
        return id;\r
    }\r
    \r
    // Concrete method with default implementation (can be overridden)\r
    public void displayInfo() {\r
        System.out.println("ID: " + id + ", Name: " + name);\r
    }\r
    \r
    // Abstract method - each subclass calculates salary differently\r
    public abstract double calculateSalary();\r
}\r
\r
// First concrete subclass\r
class FullTimeEmployee extends Employee {\r
    private double monthlySalary;\r
    private double bonus;\r
    \r
    public FullTimeEmployee(String name, int id, double monthlySalary, double bonus) {\r
        super(name, id);\r
        this.monthlySalary = monthlySalary;\r
        this.bonus = bonus;\r
    }\r
    \r
    @Override\r
    public double calculateSalary() {\r
        return monthlySalary + bonus;\r
    }\r
    \r
    @Override\r
    public void displayInfo() {\r
        super.displayInfo();\r
        System.out.println("Type: Full-Time, Salary: $" + calculateSalary());\r
    }\r
}\r
\r
// Second concrete subclass\r
class PartTimeEmployee extends Employee {\r
    private double hourlyRate;\r
    private int hoursWorked;\r
    \r
    public PartTimeEmployee(String name, int id, double hourlyRate, int hoursWorked) {\r
        super(name, id);\r
        this.hourlyRate = hourlyRate;\r
        this.hoursWorked = hoursWorked;\r
    }\r
    \r
    @Override\r
    public double calculateSalary() {\r
        return hourlyRate * hoursWorked;\r
    }\r
    \r
    @Override\r
    public void displayInfo() {\r
        super.displayInfo();\r
        System.out.println("Type: Part-Time, Hours: " + hoursWorked + ", Rate: $" + hourlyRate);\r
        System.out.println("Salary: $" + calculateSalary());\r
    }\r
}\r
\r
// Third concrete subclass\r
class Intern extends Employee {\r
    private double stipend;\r
    \r
    public Intern(String name, int id, double stipend) {\r
        super(name, id);\r
        this.stipend = stipend;\r
    }\r
    \r
    @Override\r
    public double calculateSalary() {\r
        return stipend; // Interns get fixed stipend\r
    }\r
    \r
    @Override\r
    public void displayInfo() {\r
        super.displayInfo();\r
        System.out.println("Type: Intern, Stipend: $" + stipend);\r
    }\r
}\r
\r
public class InheritanceDemo {\r
    public static void main(String[] args) {\r
        System.out.println("=== Employee Inheritance Demo ===\\n");\r
        \r
        // Polymorphic array - all treated as Employee\r
        Employee[] employees = {\r
            new FullTimeEmployee("Swadeep", 101, 5000, 1000),\r
            new PartTimeEmployee("Tuhina", 102, 25, 80),\r
            new Intern("Abhronila", 103, 1200)\r
        };\r
        \r
        // Process all employees uniformly\r
        for (Employee emp : employees) {\r
            emp.displayInfo();\r
            System.out.println("Monthly Salary: $" + emp.calculateSalary());\r
            System.out.println("------------------------");\r
        }\r
        \r
        // Demonstration of inheritance benefits\r
        System.out.println("\\n=== Polymorphism in Action ===");\r
        System.out.println("Total payroll: $" + calculateTotalPayroll(employees));\r
    }\r
    \r
    // Method works with any Employee subclass thanks to abstraction\r
    public static double calculateTotalPayroll(Employee[] employees) {\r
        double total = 0;\r
        for (Employee emp : employees) {\r
            total += emp.calculateSalary();\r
        }\r
        return total;\r
    }\r
}`,A=`// AbstractInheritanceChain.java\r
// Demonstrates multi-level inheritance with abstract classes\r
\r
// Level 1: Most abstract\r
abstract class Animal {\r
    protected String name;\r
    \r
    public Animal(String name) {\r
        this.name = name;\r
    }\r
    \r
    // Abstract methods at top level\r
    public abstract void makeSound();\r
    public abstract void move();\r
    \r
    // Concrete method\r
    public void eat() {\r
        System.out.println(name + " is eating");\r
    }\r
    \r
    public String getName() {\r
        return name;\r
    }\r
}\r
\r
// Level 2: Partial implementation - still abstract\r
abstract class Mammal extends Animal {\r
    protected int bodyTemperature = 37; // Celsius\r
    \r
    public Mammal(String name) {\r
        super(name);\r
    }\r
    \r
    // Implements move() - all mammals move similarly\r
    @Override\r
    public void move() {\r
        System.out.println(name + " is walking/running");\r
    }\r
    \r
    // Adds new abstract method specific to mammals\r
    public abstract void feedMilk();\r
    \r
    // Concrete method for mammals\r
    public void regulateTemperature() {\r
        System.out.println(name + " regulating body temperature: " + bodyTemperature + "°C");\r
    }\r
}\r
\r
// Level 3: Further specialization - still abstract?\r
abstract class Canine extends Mammal {\r
    public Canine(String name) {\r
        super(name);\r
    }\r
    \r
    // Can override or add more abstract methods\r
    public abstract void howl();\r
    \r
    // Concrete method for all canines\r
    public void wagTail() {\r
        System.out.println(name + " is wagging tail");\r
    }\r
}\r
\r
// Level 4: Concrete class\r
class Dog extends Canine {\r
    private String breed;\r
    \r
    public Dog(String name, String breed) {\r
        super(name);\r
        this.breed = breed;\r
    }\r
    \r
    @Override\r
    public void makeSound() {\r
        System.out.println(name + " says: Woof! Woof!");\r
    }\r
    \r
    @Override\r
    public void feedMilk() {\r
        System.out.println(name + " the puppy drinks mother's milk");\r
    }\r
    \r
    @Override\r
    public void howl() {\r
        System.out.println(name + " howls: Awooooo!");\r
    }\r
    \r
    // Dog-specific behavior\r
    public void fetch() {\r
        System.out.println(name + " is fetching the ball");\r
    }\r
}\r
\r
// Another concrete class at level 4\r
class Wolf extends Canine {\r
    private String packName;\r
    \r
    public Wolf(String name, String packName) {\r
        super(name);\r
        this.packName = packName;\r
    }\r
    \r
    @Override\r
    public void makeSound() {\r
        System.out.println(name + " growls deeply");\r
    }\r
    \r
    @Override\r
    public void feedMilk() {\r
        System.out.println(name + " (wolf pup) nurses");\r
    }\r
    \r
    @Override\r
    public void howl() {\r
        System.out.println(name + " howls to the moon!");\r
    }\r
    \r
    public void huntInPack() {\r
        System.out.println(name + " is hunting with pack: " + packName);\r
    }\r
}\r
\r
public class AbstractInheritanceChain {\r
    public static void main(String[] args) {\r
        System.out.println("=== Multi-Level Abstract Inheritance ===\\n");\r
        \r
        // Polymorphic array using top-level abstract type\r
        Animal[] animals = {\r
            new Dog("Buddy", "Golden Retriever"),\r
            new Wolf("Shadow", "Northern Pack")\r
        };\r
        \r
        for (Animal animal : animals) {\r
            System.out.println("--- " + animal.getName() + " ---");\r
            animal.makeSound();\r
            animal.move();\r
            animal.eat();\r
            \r
            // Check if it's a Canine (downcasting)\r
            if (animal instanceof Canine) {\r
                Canine canine = (Canine) animal;\r
                canine.howl();\r
                canine.wagTail();\r
            }\r
            \r
            // Check for specific types\r
            if (animal instanceof Dog) {\r
                ((Dog) animal).fetch();\r
            } else if (animal instanceof Wolf) {\r
                ((Wolf) animal).huntInPack();\r
            }\r
            System.out.println();\r
        }\r
        \r
        // Demonstrate inheritance depth\r
        System.out.println("=== Inheritance Chain Length ===");\r
        Dog dog = new Dog("Max", "Beagle");\r
        System.out.println("Dog class hierarchy:");\r
        System.out.println("Dog extends Canine extends Mammal extends Animal extends Object");\r
        System.out.println("Total levels: 5 (including Object)");\r
    }\r
}`,k=`// TemplateMethodPattern.java\r
// Classic use of abstract class inheritance: Template Method pattern\r
\r
abstract class DataProcessor {\r
    // Template method - defines algorithm skeleton\r
    // Made final to prevent subclasses from changing the algorithm structure\r
    public final void process() {\r
        loadData();\r
        processData();\r
        saveData();\r
        if (needsValidation()) {\r
            validate();\r
        }\r
        cleanup();\r
    }\r
    \r
    // Abstract methods - steps that subclasses must implement\r
    protected abstract void loadData();\r
    protected abstract void processData();\r
    protected abstract void saveData();\r
    \r
    // Hook method - optional override (default implementation)\r
    protected boolean needsValidation() {\r
        return false; // default: no validation\r
    }\r
    \r
    protected void validate() {\r
        System.out.println("Performing default validation");\r
    }\r
    \r
    // Concrete method - same for all\r
    private void cleanup() {\r
        System.out.println("Cleaning up resources");\r
    }\r
}\r
\r
// Concrete implementation for CSV processing\r
class CSVProcessor extends DataProcessor {\r
    private String filename;\r
    \r
    public CSVProcessor(String filename) {\r
        this.filename = filename;\r
    }\r
    \r
    @Override\r
    protected void loadData() {\r
        System.out.println("Loading CSV file: " + filename);\r
    }\r
    \r
    @Override\r
    protected void processData() {\r
        System.out.println("Parsing CSV rows, converting to objects");\r
    }\r
    \r
    @Override\r
    protected void saveData() {\r
        System.out.println("Saving processed CSV data to database");\r
    }\r
    \r
    @Override\r
    protected boolean needsValidation() {\r
        return true; // CSV needs validation\r
    }\r
    \r
    @Override\r
    protected void validate() {\r
        System.out.println("Validating CSV format and data types");\r
    }\r
}\r
\r
// Concrete implementation for JSON processing\r
class JSONProcessor extends DataProcessor {\r
    private String apiEndpoint;\r
    \r
    public JSONProcessor(String apiEndpoint) {\r
        this.apiEndpoint = apiEndpoint;\r
    }\r
    \r
    @Override\r
    protected void loadData() {\r
        System.out.println("Fetching JSON from API: " + apiEndpoint);\r
    }\r
    \r
    @Override\r
    protected void processData() {\r
        System.out.println("Deserializing JSON to Java objects");\r
    }\r
    \r
    @Override\r
    protected void saveData() {\r
        System.out.println("Storing processed JSON data");\r
    }\r
    \r
    // Uses default needsValidation() = false\r
}\r
\r
// Another example: Game loop template\r
abstract class Game {\r
    // Template method - the game loop\r
    public final void play() {\r
        initialize();\r
        while (!isGameOver()) {\r
            takeTurn();\r
            updateDisplay();\r
        }\r
        showGameOver();\r
        cleanup();\r
    }\r
    \r
    protected abstract void initialize();\r
    protected abstract void takeTurn();\r
    protected abstract void updateDisplay();\r
    protected abstract boolean isGameOver();\r
    protected abstract void showGameOver();\r
    \r
    protected void cleanup() {\r
        System.out.println("Game cleanup complete");\r
    }\r
}\r
\r
class ChessGame extends Game {\r
    private int moves = 0;\r
    private boolean gameOver = false;\r
    \r
    @Override\r
    protected void initialize() {\r
        System.out.println("Initializing chess board, placing pieces");\r
    }\r
    \r
    @Override\r
    protected void takeTurn() {\r
        moves++;\r
        System.out.println("Turn " + moves + ": Player moves a piece");\r
        if (moves >= 5) gameOver = true; // demo condition\r
    }\r
    \r
    @Override\r
    protected void updateDisplay() {\r
        System.out.println("Displaying chess board (updated)");\r
    }\r
    \r
    @Override\r
    protected boolean isGameOver() {\r
        return gameOver;\r
    }\r
    \r
    @Override\r
    protected void showGameOver() {\r
        System.out.println("Checkmate! Game over after " + moves + " moves.");\r
    }\r
}\r
\r
public class TemplateMethodPattern {\r
    public static void main(String[] args) {\r
        System.out.println("=== Template Method Pattern Demo ===\\n");\r
        \r
        System.out.println("--- CSV Processor ---");\r
        DataProcessor csvProcessor = new CSVProcessor("data.csv");\r
        csvProcessor.process();\r
        \r
        System.out.println("\\n--- JSON Processor ---");\r
        DataProcessor jsonProcessor = new JSONProcessor("https://api.example.com/data");\r
        jsonProcessor.process();\r
        \r
        System.out.println("\\n--- Chess Game ---");\r
        Game chess = new ChessGame();\r
        chess.play();\r
        \r
        System.out.println("\\n=== Key Insight ===");\r
        System.out.println("The abstract class defines the algorithm structure (template method)");\r
        System.out.println("Subclasses provide specific implementations for each step.");\r
        System.out.println("This promotes code reuse and enforces consistency.");\r
    }\r
}`,C=()=>{const[r,i]=a.useState(!1);return e.jsxs("div",{className:"min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-gray-100 py-12 px-4 sm:px-6 lg:px-8",children:[e.jsx("style",{children:`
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
        @keyframes softGlow {
          0%, 100% { filter: drop-shadow(0 0 2px rgba(59,130,246,0)); }
          50% { filter: drop-shadow(0 0 8px rgba(59,130,246,0.5)); }
        }
        .animate-fadeSlideUp {
          animation: fadeSlideUp 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
        }
        .animate-softGlow {
          animation: softGlow 3s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-fadeSlideUp, .animate-softGlow {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}),e.jsx("div",{className:"max-w-5xl mx-auto animate-fadeSlideUp",children:e.jsxs("div",{className:"text-center mb-12",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400",children:"Use of Abstract Class in Inheritance"}),e.jsx("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 mt-4 max-w-2xl mx-auto leading-relaxed",children:"Building powerful hierarchies — how abstract classes enable code reuse and polymorphism."})]})}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-12",children:[e.jsxs("section",{className:"bg-white/60 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 animate-fadeSlideUp",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-blue-500 pl-4 mb-4",children:"Why Abstract Classes Matter in Inheritance"}),e.jsxs("div",{className:"space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed",children:[e.jsxs("p",{children:["Abstract classes are the ",e.jsx("strong",{children:"cornerstone of inheritance hierarchies"}),". They provide a ",e.jsx("strong",{children:"partial implementation"})," that multiple subclasses can share, while forcing subclasses to implement specific behaviors. This creates a clean ",e.jsx("strong",{children:'"is-a" relationship'})," with built-in flexibility."]}),e.jsxs("p",{children:["Think of a ",e.jsx("strong",{children:"school system"}),": An abstract class ",e.jsx("code",{children:"Person"})," might have fields like ",e.jsx("code",{children:"name"}),", ",e.jsx("code",{children:"age"}),", and concrete methods like ",e.jsx("code",{children:"getAddress()"}),", but abstract methods like ",e.jsx("code",{children:"calculateFee()"})," because students and teachers calculate fees differently. That's inheritance with abstraction in action."]}),e.jsx("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg mt-3",children:e.jsxs("p",{className:"italic",children:["✨ ",e.jsx("strong",{children:"Real-world parallel:"}),' A blueprint for a "Vehicle" defines common properties (wheels, engine) and behaviors (start, stop). But "refuel()" is abstract because electric cars charge, petrol cars pump gas. Subclasses inherit the common parts and implement the rest.']})})]})]}),e.jsxs("section",{className:"bg-white/60 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 animate-fadeSlideUp",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-cyan-500 pl-4 mb-4",children:"Visualizing Abstract Class in Inheritance"}),e.jsx("div",{className:"flex justify-center my-4",children:e.jsxs("svg",{viewBox:"0 0 800 450",className:"w-full max-w-3xl h-auto","aria-label":"Abstract class inheritance hierarchy",children:[e.jsxs("g",{transform:"translate(20, 20)",children:[e.jsxs("g",{transform:"translate(250, 0)",children:[e.jsx("rect",{x:"0",y:"0",width:"260",height:"90",rx:"12",fill:"#1e293b",className:"dark:fill-gray-800 fill-gray-200",stroke:"#3b82f6",strokeWidth:"2",strokeDasharray:"8 4"}),e.jsx("text",{x:"130",y:"25",textAnchor:"middle",fill:"#93c5fd",fontSize:"14",fontWeight:"bold",children:"«abstract» Employee"}),e.jsx("line",{x1:"10",y1:"38",x2:"250",y2:"38",stroke:"#3b82f6",strokeWidth:"1"}),e.jsx("text",{x:"15",y:"55",fill:"#cbd5e1",fontSize:"11",children:"- name: String"}),e.jsx("text",{x:"15",y:"70",fill:"#cbd5e1",fontSize:"11",children:"- id: int"}),e.jsx("text",{x:"15",y:"85",fill:"#f472b6",fontSize:"11",fontStyle:"italic",children:"+ calculateSalary(): double (abstract)"})]}),e.jsx("line",{x1:"380",y1:"90",x2:"380",y2:"130",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrowOrange)"}),e.jsx("text",{x:"390",y:"115",fill:"#f59e0b",fontSize:"11",children:"extends"}),e.jsxs("g",{transform:"translate(240, 140)",children:[e.jsx("rect",{x:"0",y:"0",width:"260",height:"100",rx:"10",fill:"#0f172a",className:"dark:fill-gray-900 fill-gray-100",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"130",y:"25",textAnchor:"middle",fill:"#6ee7b7",fontSize:"13",fontWeight:"bold",children:"FullTimeEmployee"}),e.jsx("line",{x1:"10",y1:"38",x2:"250",y2:"38",stroke:"#10b981",strokeWidth:"1"}),e.jsx("text",{x:"15",y:"55",fill:"#cbd5e1",fontSize:"11",children:"- bonus: double"}),e.jsxs("text",{x:"15",y:"70",fill:"#cbd5e1",fontSize:"11",children:["+ calculateSalary(): double ","{"]}),e.jsx("text",{x:"25",y:"85",fill:"#9ca3af",fontSize:"10",children:"return salary + bonus;"}),e.jsx("text",{x:"15",y:"98",fill:"#cbd5e1",fontSize:"11",children:"}"})]}),e.jsx("line",{x1:"140",y1:"90",x2:"140",y2:"130",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrowOrange)"}),e.jsx("text",{x:"100",y:"115",fill:"#f59e0b",fontSize:"11",children:"extends"}),e.jsxs("g",{transform:"translate(0, 140)",children:[e.jsx("rect",{x:"0",y:"0",width:"260",height:"100",rx:"10",fill:"#0f172a",className:"dark:fill-gray-900 fill-gray-100",stroke:"#f97316",strokeWidth:"2"}),e.jsx("text",{x:"130",y:"25",textAnchor:"middle",fill:"#fdba74",fontSize:"13",fontWeight:"bold",children:"Contractor"}),e.jsx("line",{x1:"10",y1:"38",x2:"250",y2:"38",stroke:"#f97316",strokeWidth:"1"}),e.jsx("text",{x:"15",y:"55",fill:"#cbd5e1",fontSize:"11",children:"- hourlyRate: double"}),e.jsx("text",{x:"15",y:"70",fill:"#cbd5e1",fontSize:"11",children:"- hours: int"}),e.jsxs("text",{x:"15",y:"85",fill:"#cbd5e1",fontSize:"11",children:["+ calculateSalary(): double ","{"]}),e.jsx("text",{x:"25",y:"98",fill:"#9ca3af",fontSize:"10",children:"return hourlyRate * hours;"}),e.jsx("text",{x:"15",y:"111",fill:"#cbd5e1",fontSize:"11",children:"}"})]}),e.jsx("line",{x1:"620",y1:"90",x2:"620",y2:"130",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrowOrange)"}),e.jsx("text",{x:"630",y:"115",fill:"#f59e0b",fontSize:"11",children:"extends"}),e.jsxs("g",{transform:"translate(480, 140)",children:[e.jsx("rect",{x:"0",y:"0",width:"260",height:"100",rx:"10",fill:"#0f172a",className:"dark:fill-gray-900 fill-gray-100",stroke:"#8b5cf6",strokeWidth:"2"}),e.jsx("text",{x:"130",y:"25",textAnchor:"middle",fill:"#c4b5fd",fontSize:"13",fontWeight:"bold",children:"Intern"}),e.jsx("line",{x1:"10",y1:"38",x2:"250",y2:"38",stroke:"#8b5cf6",strokeWidth:"1"}),e.jsx("text",{x:"15",y:"55",fill:"#cbd5e1",fontSize:"11",children:"- stipend: double"}),e.jsxs("text",{x:"15",y:"70",fill:"#cbd5e1",fontSize:"11",children:["+ calculateSalary(): double ","{"]}),e.jsx("text",{x:"25",y:"85",fill:"#9ca3af",fontSize:"10",children:"return stipend;"}),e.jsx("text",{x:"15",y:"98",fill:"#cbd5e1",fontSize:"11",children:"}"})]})]}),e.jsx("defs",{children:e.jsx("marker",{id:"arrowOrange",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#f59e0b"})})})]})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-3 text-center text-sm text-gray-600 dark:text-gray-400 mt-4",children:[e.jsxs("div",{className:"p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-all",children:["🏛️ ",e.jsx("span",{className:"font-medium",children:"Abstract Class"})," – Common blueprint"]}),e.jsxs("div",{className:"p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-all",children:["📦 ",e.jsx("span",{className:"font-medium",children:"Inheritance"})," – Reuse & extend"]}),e.jsxs("div",{className:"p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-all",children:["🎯 ",e.jsx("span",{className:"font-medium",children:"Polymorphism"})," – Treat all uniformly"]})]})]}),e.jsxs("section",{className:"bg-white/60 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 animate-fadeSlideUp",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-green-500 pl-4 mb-4",children:"Inheritance in Action"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:"See how abstract classes enable powerful inheritance hierarchies:"}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(t,{fileModule:S,title:"InheritanceDemo.java",highlightLines:[4,5,6,9,10,11,14,15,16]}),e.jsx(t,{fileModule:A,title:"AbstractInheritanceChain.java",highlightLines:[4,5,6,10,11,12,16,17,18]}),e.jsx(t,{fileModule:k,title:"TemplateMethodPattern.java",highlightLines:[5,6,7,8,9,12,13,14,17,18]})]}),e.jsx("div",{className:"mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:e.jsxs("p",{className:"text-sm",children:["💡 ",e.jsx("strong",{children:"Observation:"})," Notice how the abstract class ",e.jsx("code",{children:"Employee"})," provides common fields and concrete methods (",e.jsx("code",{children:"getName()"}),", ",e.jsx("code",{children:"getId()"}),"), while abstract method ",e.jsx("code",{children:"calculateSalary()"})," is implemented differently by each subclass. This is the essence of inheritance with abstraction."]})})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeSlideUp",children:[e.jsxs("div",{className:"bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 rounded-xl p-5 border border-yellow-200 dark:border-yellow-800 hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-semibold flex items-center gap-2",children:"💎 Tips & Tricks"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 mt-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["Use abstract classes to define ",e.jsx("strong",{children:"common behavior"})," and ",e.jsx("strong",{children:"state"})," that multiple subclasses share."]}),e.jsxs("li",{children:["Place ",e.jsx("strong",{children:"template methods"})," (concrete methods that call abstract ones) in the abstract class to define algorithms."]}),e.jsxs("li",{children:["Use ",e.jsx("strong",{children:"protected fields"})," in abstract classes when subclasses need direct access, otherwise keep them private with getters/setters."]}),e.jsxs("li",{children:["Consider the ",e.jsx("strong",{children:"depth of hierarchy"})," – too many levels can become hard to maintain."]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 rounded-xl p-5 border border-red-200 dark:border-red-800 hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-semibold flex items-center gap-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 mt-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Overusing inheritance"}),' – not every relationship is "is-a". Composition is often better.']}),e.jsxs("li",{children:[e.jsx("strong",{children:"Deep inheritance trees"})," – more than 3-4 levels make code hard to understand."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting to call super()"})," – constructors in abstract classes must be explicitly called."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Modifying abstract class breaks all subclasses"})," – design abstract classes carefully as they are a strong contract."]})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeSlideUp",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md border-l-4 border-green-500",children:[e.jsx("h3",{className:"text-xl font-semibold",children:"✅ Best Practices"}),e.jsxs("ul",{className:"space-y-2 mt-2 text-gray-700 dark:text-gray-300 list-disc list-inside",children:[e.jsxs("li",{children:["Keep abstract classes ",e.jsx("strong",{children:"focused"})," – one clear responsibility."]}),e.jsxs("li",{children:["Document the ",e.jsx("strong",{children:"intended usage"})," of abstract methods."]}),e.jsxs("li",{children:["Prefer ",e.jsx("strong",{children:"interfaces"})," for pure contracts, abstract classes for code reuse."]}),e.jsxs("li",{children:["Use meaningful names that reflect the abstraction (e.g., ",e.jsx("code",{children:"AbstractPaymentProcessor"}),")."]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md border-l-4 border-blue-500",children:[e.jsx("h3",{className:"text-xl font-semibold",children:"📋 Mini Checklist"}),e.jsxs("ul",{className:"space-y-2 mt-2 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:'✔️ Does the abstract class represent a genuine "is-a" relationship?'}),e.jsx("li",{children:"✔️ Are common fields and methods properly factored into the abstract class?"}),e.jsx("li",{children:"✔️ Do subclasses override all abstract methods?"}),e.jsx("li",{children:"✔️ Is the inheritance depth reasonable (≤ 3 levels)?"})]})]})]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800/60 rounded-xl p-5 border-l-8 border-indigo-400 animate-fadeSlideUp",children:[e.jsx("h3",{className:"font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-2",children:"🧠 Think about..."}),e.jsxs("p",{className:"italic text-gray-700 dark:text-gray-300 mt-1",children:["In the Employee example, why is ",e.jsx("code",{children:"calculateSalary()"})," abstract while ",e.jsx("code",{children:"getName()"})," is concrete? What would happen if we made ",e.jsx("code",{children:"getName()"})," abstract as well? Would that make sense?"]}),e.jsxs("p",{className:"text-sm text-gray-500 mt-2",children:["Try adding a new subclass ",e.jsx("code",{children:"Manager"})," that extends ",e.jsx("code",{children:"FullTimeEmployee"}),". Does it need to implement ",e.jsx("code",{children:"calculateSalary()"})," again? Why or why not?"]})]}),e.jsx("div",{className:"animate-fadeSlideUp",children:e.jsx(s,{title:"Abstract Class in Inheritance - FAQs",questions:j})}),e.jsx("div",{className:"animate-fadeSlideUp mt-8",children:e.jsx(n,{note:"Emphasize the 'is-a' test: if a Student 'is-a' Person, inheritance makes sense. Abstract classes are perfect for 'partially defined' concepts like Shape, Employee, Animal. Use the analogy of a restaurant menu: abstract class = 'Appetizer' (common properties: price, name), concrete subclasses = 'SpringRolls', 'Soup' (specific preparation). Students should practice building small hierarchies with 1 abstract parent and 2-3 concrete children."})})]})]})},L=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"})),N=[{question:"What is the primary difference between an abstract class and a concrete class?",shortAnswer:"Abstract classes cannot be instantiated and may have abstract methods; concrete classes can be instantiated and have all methods implemented.",explanation:"Concrete classes are 'complete' and ready to use. Abstract classes are 'incomplete' blueprints that must be extended.",hint:"Can you use 'new' with it? If yes → concrete; if no → abstract.",level:"basic",codeExample:`abstract class A {} // cannot instantiate
class B {} // can instantiate: new B()`},{question:"Can a concrete class extend an abstract class?",shortAnswer:"Yes, and it must implement all abstract methods from the abstract parent.",explanation:"The concrete class becomes complete by implementing all inherited abstract methods. Otherwise, it would also need to be abstract.",hint:"Concrete class = all methods have bodies.",level:"basic",codeExample:`abstract class Animal { abstract void sound(); }
class Dog extends Animal { void sound() {} } // OK`},{question:"Can an abstract class extend a concrete class?",shortAnswer:"Yes, an abstract class can extend a concrete class, and it may override methods or add new abstract ones.",explanation:"This allows you to take a fully implemented class and make it abstract for further specialization.",hint:"Useful when you want to force additional methods in subclasses.",level:"intermediate",codeExample:`class Concrete { void doIt() {} }
abstract class Abstract extends Concrete { abstract void doMore(); }`},{question:"What happens if you try to instantiate an abstract class?",shortAnswer:"Compiler error: 'Cannot instantiate the type AbstractClass'.",explanation:"Abstract classes are incomplete (may have abstract methods). Java prevents creating instances to avoid calling undefined methods.",hint:"The error message is clear: you cannot create an object of an abstract type.",level:"basic",codeExample:`abstract class A {}
// A a = new A(); // COMPILE ERROR`},{question:"Can a concrete class have abstract methods?",shortAnswer:"No. If a class contains any abstract method, the class must be declared abstract.",explanation:"A concrete class is considered 'complete'. An abstract method would make it incomplete, which is contradictory.",hint:"Compiler error: 'The abstract method can only be defined by an abstract class'.",level:"basic",codeExample:"class Bad { abstract void m(); } // ERROR"},{question:"Which one can be marked 'final' — abstract class or concrete class?",shortAnswer:"Concrete classes can be final; abstract classes cannot be final.",explanation:"Final prevents inheritance. Abstract classes are designed to be extended, so final would contradict their purpose.",hint:"A final abstract class would be useless — can't instantiate, can't extend.",level:"intermediate",codeExample:`final class Concrete {} // OK
// final abstract class Abstract {} // ERROR`},{question:"Can both abstract and concrete classes have constructors?",shortAnswer:"Yes, both can have constructors. Abstract class constructors are called via super() from subclasses.",explanation:"Constructors initialize state. For abstract classes, they cannot be called with 'new' but are invoked during subclass instantiation.",hint:"The constructor chain includes abstract classes.",level:"intermediate",codeExample:`abstract class A { A() {} }
class B extends A { B() { super(); } }`},{question:"Which one is better for code reuse — abstract class or concrete class?",shortAnswer:"Abstract classes are better for code reuse in a hierarchy because they can provide common implementation while forcing subclasses to implement specific parts.",explanation:"Concrete classes can also be extended for reuse, but they don't enforce any contracts through abstract methods.",hint:"Abstract classes give you 'partial' reuse with required customization.",level:"intermediate",codeExample:"abstract class Base { void common() {} abstract void custom(); } // forces customization"},{question:"Can you create an array of abstract class type?",shortAnswer:"Yes, you can declare an array of abstract class type, but you can only store concrete subclass instances in it.",explanation:"The array reference type can be abstract; the actual objects must be concrete subclasses.",hint:"Shape[] shapes = new Shape[10]; shapes[0] = new Circle(); // valid",level:"intermediate",codeExample:"Animal[] animals = new Animal[5]; animals[0] = new Dog(); // OK"},{question:"Which one can have static methods — abstract or concrete?",shortAnswer:"Both can have static methods. Static methods belong to the class, not instances.",explanation:"Static methods are fully implemented and can be called on the class name, regardless of whether the class is abstract or concrete.",hint:"Abstract class can have a main() method and run!",level:"intermediate",codeExample:`abstract class A { static void m() {} } // OK
class B { static void m() {} } // OK`},{question:"Can a concrete class be used as a base class?",shortAnswer:"Yes, concrete classes can be extended. However, they don't force subclasses to implement anything.",explanation:"Concrete base classes are common. Subclasses may override methods but aren't forced to.",hint:"ArrayList extends AbstractList (abstract), but you can also extend ArrayList (concrete).",level:"basic",codeExample:`class Parent { void m() {} }
class Child extends Parent { } // valid`},{question:"What is the memory allocation difference between abstract and concrete classes?",shortAnswer:"No difference. Both define instance variables and methods. Memory is allocated when a concrete instance is created.",explanation:"Abstract classes themselves don't occupy memory; only their concrete subclasses do when instantiated.",hint:"Abstract class is a type, not an object.",level:"advanced",codeExample:"// No memory for abstract class itself; only for new ConcreteSubclass()"},{question:"Can a concrete class override an abstract method from a parent abstract class?",shortAnswer:"Yes, that's required. The concrete class must provide implementations for all inherited abstract methods.",explanation:"Overriding abstract methods is mandatory for concrete subclasses. They can also override concrete methods optionally.",hint:"The @Override annotation is recommended for clarity.",level:"basic",codeExample:`abstract class A { abstract void m(); }
class B extends A { @Override void m() {} } // must override`},{question:"Which one is more flexible for future changes — abstract or concrete?",shortAnswer:"Abstract classes are more flexible for future changes because you can add abstract methods without breaking existing code (subclasses become abstract, but that's a design change).",explanation:"Adding abstract methods forces subclasses to implement them. Adding concrete methods to an abstract class doesn't break subclasses.",hint:"Design for change: abstract classes allow you to add new abstract methods (breaking change) or concrete methods (safe).",level:"expert",codeExample:"// Adding new abstract method breaks all concrete subclasses (they become abstract or must implement)"},{question:"Can you use the instanceof operator with abstract classes?",shortAnswer:"Yes, instanceof works with abstract class types because the actual object is always a concrete subclass.",explanation:"The operator checks the actual object's type against the abstract class, returning true if it's a subclass instance.",hint:"if (shape instanceof Circle) { ... }",level:"intermediate",codeExample:"Animal a = new Dog(); if (a instanceof Animal) { } // true"},{question:"What is the default superclass for both abstract and concrete classes?",shortAnswer:"Object class. All classes (abstract or concrete) implicitly extend Object.",explanation:"Object is the root of the Java class hierarchy. Abstract classes also inherit Object's methods (toString, equals, hashCode).",hint:"You can override toString() in an abstract class.",level:"basic",codeExample:"abstract class A { } // A extends Object implicitly"},{question:"Can an abstract class have a concrete method that calls an abstract method?",shortAnswer:"Yes, this is the Template Method pattern. The concrete method defines an algorithm using abstract steps.",explanation:"This is a powerful design pattern where the abstract class controls the flow and subclasses provide specific implementations.",hint:"The abstract class says 'when to do', subclasses say 'how to do'.",level:"advanced",codeExample:"abstract class Game { final void play() { start(); playTurn(); end(); } abstract void start(); abstract void playTurn(); abstract void end(); }"},{question:"Which one is faster to instantiate — abstract or concrete?",shortAnswer:"You cannot instantiate abstract classes directly. Concrete classes have normal instantiation overhead, which is minimal.",explanation:"Instantiation performance is similar for all classes. The abstract vs concrete distinction doesn't affect speed.",hint:"Focus on design, not micro-optimization.",level:"advanced",codeExample:"// No performance difference between new Concrete1() and new Concrete2()"},{question:"Can you have a private constructor in an abstract class?",shortAnswer:"Yes, but then the abstract class cannot be extended by any subclass outside the class itself.",explanation:"Private constructors prevent subclasses from calling super(). The abstract class becomes unusable (can't instantiate, can't extend). Usually not useful.",hint:"Not recommended — makes the abstract class useless.",level:"expert",codeExample:"abstract class A { private A() {} } // cannot be extended"},{question:"What is the difference in serialization between abstract and concrete classes?",shortAnswer:"Both can be serializable. Abstract classes can define serialVersionUID and serialization behavior for their fields.",explanation:"Serialization works the same for both, but abstract classes cannot be instantiated directly during deserialization (concrete subclasses are created).",hint:"The concrete subclass must be serializable as well.",level:"expert",codeExample:"abstract class Base implements Serializable { protected transient int cache; }"},{question:"Can you use a concrete class where an abstract class is expected?",shortAnswer:"Yes, through polymorphism. A concrete subclass can be used wherever the abstract superclass type is expected.",explanation:"This is the essence of polymorphism — coding to the abstraction.",hint:"List<String> list = new ArrayList<>(); // List is interface, ArrayList concrete",level:"intermediate",codeExample:"Shape s = new Circle(); // Shape abstract, Circle concrete"},{question:"Which one should you use for a utility class with only static methods?",shortAnswer:"Concrete class with a private constructor to prevent instantiation.",explanation:"Utility classes like Math, Collections are concrete, final, and have private constructors. Abstract classes are not appropriate because they imply inheritance.",hint:"Mark the class as final and provide a private constructor.",level:"intermediate",codeExample:"final class Utils { private Utils() {} public static void doIt() {} }"},{question:"Can an abstract class be used as a method parameter type?",shortAnswer:"Yes, you can declare method parameters of abstract class type. Any concrete subclass can be passed.",explanation:"This allows the method to work with any subclass, promoting polymorphism.",hint:"void process(Animal a) { a.sound(); } // works with Dog, Cat",level:"intermediate",codeExample:"public void save(Employee e) { e.calculateSalary(); }"},{question:"What is the difference in testability between abstract and concrete classes?",shortAnswer:"Abstract classes require a test-specific subclass or mocking; concrete classes can be instantiated directly in tests.",explanation:"Testing abstract classes is possible but requires creating an anonymous subclass or using frameworks like Mockito.",hint:"Concrete classes are easier to test in isolation.",level:"advanced",codeExample:"// Testing abstract class: new AbstractClass() { void abstractMethod() {} }.concreteMethod();"},{question:"Can you have a concrete class that is also abstract? (Trick question)",shortAnswer:"No, a class cannot be both concrete and abstract. They are mutually exclusive.",explanation:"Abstract is a modifier; concrete is the absence of abstract. A class either has the abstract keyword or not.",hint:"It's like 'wet' and 'dry' — can't be both.",level:"basic",codeExample:"// A class is either abstract or concrete, not both"},{question:"What happens to abstract methods when you cast a concrete object to its abstract superclass?",shortAnswer:"The abstract methods still execute the concrete subclass's implementation (polymorphism).",explanation:"Casting doesn't change the object's actual type. The overridden method in the concrete class is still called.",hint:"The object 'remembers' what it really is.",level:"intermediate",codeExample:"Animal a = new Dog(); ((Animal)a).sound(); // calls Dog's sound()"},{question:"Which one can have a main method for application entry point?",shortAnswer:"Both can have a main method, and it can be executed. Abstract classes can run even though they can't be instantiated.",explanation:"The main method is static, so it belongs to the class, not an instance. Abstract class with main() is a valid program entry.",hint:"Try it: put public static void main in an abstract class — it runs.",level:"intermediate",codeExample:'abstract class MainDemo { public static void main(String[] args) { System.out.println("Hello"); } }'},{question:"What is the difference in bytecode between abstract and concrete classes?",shortAnswer:"Abstract classes have the ACC_ABSTRACT flag in the class file. Abstract methods have ACC_ABSTRACT flag and no Code attribute.",explanation:"The JVM enforces that abstract classes cannot be instantiated and that concrete subclasses implement all abstract methods.",hint:"The bytecode difference is minimal but crucial for the JVM.",level:"expert",codeExample:"// javap -v AbstractClass shows 'flags: ACC_ABSTRACT, ACC_PUBLIC'"},{question:"Can you have a concrete class that implements an interface with abstract methods?",shortAnswer:"Yes, the concrete class must implement all abstract methods from the interface.",explanation:"Interfaces are abstract by definition. A concrete class implementing an interface must provide bodies for all interface methods.",hint:"Same rule as extending abstract class — all abstract methods must be implemented.",level:"basic",codeExample:`interface I { void m(); }
class C implements I { public void m() {} } // OK`},{question:"What is the rule of thumb for choosing between abstract and concrete base class?",shortAnswer:"If the base class should never be instantiated on its own and/or has abstract methods → make it abstract. Otherwise, make it concrete.",explanation:"Default to concrete. Only use abstract when you specifically need to prevent instantiation or enforce method implementation.",hint:"When in doubt, start concrete. You can always refactor to abstract later.",level:"intermediate",codeExample:`// Start: class Employee { }
// Refactor: abstract class Employee { abstract double calculateSalary(); }`}],E=`// ComparisonDemo.java\r
// Direct comparison between abstract and concrete classes\r
\r
// ========== ABSTRACT CLASS ==========\r
// Cannot be instantiated, may have abstract methods\r
abstract class Shape {\r
    protected String color;\r
    \r
    // Constructor - exists but cannot be called directly with 'new'\r
    public Shape(String color) {\r
        this.color = color;\r
    }\r
    \r
    // Concrete method - fully implemented\r
    public String getColor() {\r
        return color;\r
    }\r
    \r
    // Abstract method - no body, must be overridden\r
    public abstract double getArea();\r
    \r
    // Another concrete method\r
    public void display() {\r
        System.out.println("This is a " + color + " shape with area: " + getArea());\r
    }\r
}\r
\r
// ========== CONCRETE CLASS ==========\r
// Can be instantiated, all methods have bodies\r
class Circle {\r
    private double radius;\r
    private String color;\r
    \r
    // Constructor - can be called with 'new'\r
    public Circle(double radius, String color) {\r
        this.radius = radius;\r
        this.color = color;\r
    }\r
    \r
    // All methods are concrete (fully implemented)\r
    public double getArea() {\r
        return Math.PI * radius * radius;\r
    }\r
    \r
    public String getColor() {\r
        return color;\r
    }\r
    \r
    public void display() {\r
        System.out.println("Circle: radius=" + radius + ", color=" + color + ", area=" + getArea());\r
    }\r
}\r
\r
public class ComparisonDemo {\r
    public static void main(String[] args) {\r
        System.out.println("=== ABSTRACT CLASS USAGE ===");\r
        // Shape s = new Shape("red"); // ERROR: Cannot instantiate abstract class\r
        \r
        // Must use concrete subclass\r
        class Rectangle extends Shape {\r
            private double width, height;\r
            \r
            public Rectangle(String color, double width, double height) {\r
                super(color);\r
                this.width = width;\r
                this.height = height;\r
            }\r
            \r
            @Override\r
            public double getArea() {\r
                return width * height;\r
            }\r
        }\r
        \r
        Shape rect = new Rectangle("blue", 5, 3);\r
        rect.display();\r
        \r
        System.out.println("\\n=== CONCRETE CLASS USAGE ===");\r
        Circle circle = new Circle(4.2, "red");  // Direct instantiation\r
        circle.display();\r
        \r
        System.out.println("\\n=== KEY DIFFERENCES ===");\r
        System.out.println("1. Abstract class: cannot use 'new'");\r
        System.out.println("2. Concrete class: can use 'new'");\r
        System.out.println("3. Abstract class: may have abstract methods (no body)");\r
        System.out.println("4. Concrete class: all methods have bodies");\r
    }\r
}`,T=`// AbstractVsConcrete.java\r
// Comprehensive comparison with real-world example\r
\r
// ===== ABSTRACT CLASS =====\r
// Represents a generic payment method\r
abstract class Payment {\r
    protected double amount;\r
    protected String transactionId;\r
    \r
    public Payment(double amount) {\r
        this.amount = amount;\r
        this.transactionId = generateTransactionId();\r
    }\r
    \r
    // Concrete method - shared by all payments\r
    public void printReceipt() {\r
        System.out.println("Transaction ID: " + transactionId);\r
        System.out.println("Amount: $" + amount);\r
        System.out.println("Payment Type: " + getPaymentType());\r
        System.out.println("Status: " + processPayment());\r
    }\r
    \r
    // Concrete helper method\r
    private String generateTransactionId() {\r
        return "TXN" + System.currentTimeMillis();\r
    }\r
    \r
    // Abstract methods - each payment type implements differently\r
    public abstract String processPayment();\r
    public abstract String getPaymentType();\r
}\r
\r
// Concrete subclass 1\r
class CreditCardPayment extends Payment {\r
    private String cardNumber;\r
    \r
    public CreditCardPayment(double amount, String cardNumber) {\r
        super(amount);\r
        this.cardNumber = maskCardNumber(cardNumber);\r
    }\r
    \r
    @Override\r
    public String processPayment() {\r
        // Credit card specific logic\r
        return "SUCCESS: Credit card charged $" + amount;\r
    }\r
    \r
    @Override\r
    public String getPaymentType() {\r
        return "CREDIT_CARD";\r
    }\r
    \r
    private String maskCardNumber(String number) {\r
        return "****-****-****-" + number.substring(number.length() - 4);\r
    }\r
}\r
\r
// Concrete subclass 2\r
class PayPalPayment extends Payment {\r
    private String email;\r
    \r
    public PayPalPayment(double amount, String email) {\r
        super(amount);\r
        this.email = email;\r
    }\r
    \r
    @Override\r
    public String processPayment() {\r
        // PayPal specific API call\r
        return "SUCCESS: PayPal payment from " + email;\r
    }\r
    \r
    @Override\r
    public String getPaymentType() {\r
        return "PAYPAL";\r
    }\r
}\r
\r
// ===== CONCRETE CLASS =====\r
// Complete, ready-to-use class (not meant to be extended)\r
final class UtilityHelper {\r
    private UtilityHelper() {} // Prevent instantiation\r
    \r
    public static double roundToTwoDecimals(double value) {\r
        return Math.round(value * 100.0) / 100.0;\r
    }\r
    \r
    public static String formatCurrency(double amount) {\r
        return "$" + String.format("%.2f", amount);\r
    }\r
}\r
\r
// Another concrete class - can be instantiated and extended\r
class Customer {\r
    private String name;\r
    private String email;\r
    \r
    public Customer(String name, String email) {\r
        this.name = name;\r
        this.email = email;\r
    }\r
    \r
    public void makePayment(Payment payment) {\r
        System.out.println(name + " making payment of " + UtilityHelper.formatCurrency(payment.amount));\r
        payment.printReceipt();\r
    }\r
    \r
    // Getters and setters (concrete)\r
    public String getName() { return name; }\r
    public void setName(String name) { this.name = name; }\r
}\r
\r
public class AbstractVsConcrete {\r
    public static void main(String[] args) {\r
        System.out.println("=== ABSTRACT CLASS IN ACTION ===\\n");\r
        \r
        // Cannot do: Payment p = new Payment(100); // ERROR\r
        \r
        Payment ccPayment = new CreditCardPayment(299.99, "1234567890123456");\r
        Payment ppPayment = new PayPalPayment(49.99, "swadeep@example.com");\r
        \r
        ccPayment.printReceipt();\r
        System.out.println();\r
        ppPayment.printReceipt();\r
        \r
        System.out.println("\\n=== CONCRETE CLASS IN ACTION ===\\n");\r
        \r
        Customer customer = new Customer("Abhronila", "abhronila@example.com");\r
        customer.makePayment(ccPayment);\r
        \r
        System.out.println("\\n=== UTILITY CONCRETE CLASS ===");\r
        System.out.println("Formatted: " + UtilityHelper.formatCurrency(123.456));\r
        System.out.println("Rounded: " + UtilityHelper.roundToTwoDecimals(123.456));\r
        \r
        // UtilityHelper helper = new UtilityHelper(); // ERROR: private constructor\r
    }\r
}`,R=`// WhenToUseWhat.java\r
// Decision guide: When to use abstract vs concrete class\r
\r
// SCENARIO 1: You have a clear hierarchy with shared behavior\r
// Solution: ABSTRACT class\r
abstract class Employee {\r
    protected String name;\r
    protected int id;\r
    \r
    public Employee(String name, int id) {\r
        this.name = name;\r
        this.id = id;\r
    }\r
    \r
    public void displayInfo() {\r
        System.out.println("Name: " + name + ", ID: " + id);\r
    }\r
    \r
    public abstract double calculateSalary(); // Each type calculates differently\r
}\r
\r
class Manager extends Employee {\r
    private double baseSalary;\r
    private double bonus;\r
    \r
    public Manager(String name, int id, double baseSalary, double bonus) {\r
        super(name, id);\r
        this.baseSalary = baseSalary;\r
        this.bonus = bonus;\r
    }\r
    \r
    @Override\r
    public double calculateSalary() {\r
        return baseSalary + bonus;\r
    }\r
}\r
\r
// SCENARIO 2: Class is complete and ready to use\r
// Solution: CONCRETE class\r
class Address {\r
    private String street;\r
    private String city;\r
    private String zipCode;\r
    \r
    public Address(String street, String city, String zipCode) {\r
        this.street = street;\r
        this.city = city;\r
        this.zipCode = zipCode;\r
    }\r
    \r
    public String getFullAddress() {\r
        return street + ", " + city + " - " + zipCode;\r
    }\r
    \r
    // All methods fully implemented\r
    public boolean isValid() {\r
        return zipCode != null && zipCode.matches("\\\\d{5}");\r
    }\r
}\r
\r
// SCENARIO 3: Utility class - no instantiation, all static\r
// Solution: CONCRETE class with private constructor\r
class MathUtils {\r
    private MathUtils() {} // Prevent instantiation\r
    \r
    public static int add(int a, int b) { return a + b; }\r
    public static int subtract(int a, int b) { return a - b; }\r
}\r
\r
// SCENARIO 4: You want to prevent extension\r
// Solution: CONCRETE class marked final\r
final class Configuration {\r
    private static final String APP_NAME = "MyApp";\r
    private static final String VERSION = "1.0";\r
    \r
    public static String getAppName() { return APP_NAME; }\r
    public static String getVersion() { return VERSION; }\r
}\r
\r
// SCENARIO 5: Template method pattern - algorithm skeleton\r
// Solution: ABSTRACT class with final template method\r
abstract class DataProcessor {\r
    // Template method - defines algorithm structure\r
    public final void process() {\r
        load();\r
        processData();\r
        save();\r
        cleanup();\r
    }\r
    \r
    protected abstract void load();\r
    protected abstract void processData();\r
    protected abstract void save();\r
    \r
    private void cleanup() {\r
        System.out.println("Cleaning up resources");\r
    }\r
}\r
\r
class CSVProcessor extends DataProcessor {\r
    @Override protected void load() { System.out.println("Loading CSV"); }\r
    @Override protected void processData() { System.out.println("Parsing CSV"); }\r
    @Override protected void save() { System.out.println("Saving CSV data"); }\r
}\r
\r
public class WhenToUseWhat {\r
    public static void main(String[] args) {\r
        System.out.println("=== Decision Guide ===\\n");\r
        \r
        System.out.println("USE ABSTRACT CLASS WHEN:");\r
        System.out.println("1. You have a base class that shouldn't be instantiated");\r
        System.out.println("2. You want to provide common code to subclasses");\r
        System.out.println("3. You want to force subclasses to implement specific methods");\r
        System.out.println("4. You need instance variables (state) in the base class");\r
        \r
        System.out.println("\\nUSE CONCRETE CLASS WHEN:");\r
        System.out.println("1. The class is complete and ready to use");\r
        System.out.println("2. You want to create utility classes (static methods)");\r
        System.out.println("3. You want to mark the class as final (no extension)");\r
        System.out.println("4. The class represents a leaf in the hierarchy");\r
        \r
        System.out.println("\\n=== EXAMPLES ===");\r
        \r
        // Abstract class usage\r
        Manager mgr = new Manager("Debangshu", 1001, 75000, 10000);\r
        System.out.println("Manager salary: $" + mgr.calculateSalary());\r
        \r
        // Concrete class usage\r
        Address addr = new Address("123 Main St", "Barrackpore", "700120");\r
        System.out.println("Address: " + addr.getFullAddress());\r
        \r
        // Utility class\r
        System.out.println("5 + 3 = " + MathUtils.add(5, 3));\r
        \r
        // Template method\r
        DataProcessor processor = new CSVProcessor();\r
        processor.process();\r
    }\r
}`,O=()=>{const[r,i]=a.useState(!1);return e.jsxs("div",{className:"min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-gray-100 py-12 px-4 sm:px-6 lg:px-8",children:[e.jsx("style",{children:`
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
        @keyframes softGlow {
          0%, 100% { filter: drop-shadow(0 0 2px rgba(59,130,246,0)); }
          50% { filter: drop-shadow(0 0 8px rgba(59,130,246,0.5)); }
        }
        .animate-fadeSlideUp {
          animation: fadeSlideUp 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
        }
        .animate-softGlow {
          animation: softGlow 3s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-fadeSlideUp, .animate-softGlow {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}),e.jsx("div",{className:"max-w-5xl mx-auto animate-fadeSlideUp",children:e.jsxs("div",{className:"text-center mb-12",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-600 to-red-600 dark:from-orange-400 dark:to-red-400",children:"Abstract Class vs Concrete Class"}),e.jsx("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 mt-4 max-w-2xl mx-auto leading-relaxed",children:"Understanding when to use which — the blueprint vs the finished product."})]})}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-12",children:[e.jsxs("section",{className:"bg-white/60 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 animate-fadeSlideUp",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-orange-500 pl-4 mb-4",children:"Abstract vs Concrete: The Core Distinction"}),e.jsxs("div",{className:"space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed",children:[e.jsxs("p",{children:["Every class in Java is either ",e.jsx("strong",{className:"text-orange-600 dark:text-orange-400",children:"abstract"})," or ",e.jsx("strong",{className:"text-green-600 dark:text-green-400",children:"concrete"}),". The difference is fundamental: ",e.jsx("strong",{children:"concrete classes"})," are fully implemented and can be instantiated, while ",e.jsx("strong",{children:"abstract classes"})," are incomplete blueprints that cannot be instantiated."]}),e.jsxs("p",{children:["Think of a ",e.jsx("strong",{children:"concrete class"})," as a finished house — you can live in it. An ",e.jsx("strong",{children:"abstract class"})," is a blueprint — you can't live in it, but you can build houses (concrete subclasses) from it."]}),e.jsx("div",{className:"bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg mt-3",children:e.jsxs("p",{className:"italic",children:["✨ ",e.jsx("strong",{children:"Real-world parallel:"}),' A "Recipe" is abstract (steps, but missing specifics like "add 2 cups flour"). A "ChocolateCakeRecipe" is concrete — you can follow it to bake a cake.']})})]})]}),e.jsxs("section",{className:"bg-white/60 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 animate-fadeSlideUp",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-purple-500 pl-4 mb-4",children:"Visual Comparison"}),e.jsx("div",{className:"flex justify-center my-4",children:e.jsx("svg",{viewBox:"0 0 800 380",className:"w-full max-w-4xl h-auto","aria-label":"Abstract vs Concrete comparison",children:e.jsxs("g",{transform:"translate(20, 20)",children:[e.jsxs("g",{transform:"translate(0, 0)",children:[e.jsx("rect",{x:"0",y:"0",width:"360",height:"320",rx:"15",fill:"#1e293b",className:"dark:fill-gray-800 fill-gray-100",stroke:"#f97316",strokeWidth:"2",strokeDasharray:"8 4"}),e.jsx("text",{x:"180",y:"30",textAnchor:"middle",fill:"#fdba74",fontSize:"16",fontWeight:"bold",children:"ABSTRACT CLASS"}),e.jsx("line",{x1:"15",y1:"45",x2:"345",y2:"45",stroke:"#f97316",strokeWidth:"1"}),e.jsx("text",{x:"20",y:"70",fill:"#cbd5e1",fontSize:"13",children:"✗ Cannot be instantiated"}),e.jsx("text",{x:"20",y:"95",fill:"#cbd5e1",fontSize:"13",children:"✗ May have abstract methods (no body)"}),e.jsx("text",{x:"20",y:"120",fill:"#cbd5e1",fontSize:"13",children:"✓ Can have constructors (called by subclasses)"}),e.jsx("text",{x:"20",y:"145",fill:"#cbd5e1",fontSize:"13",children:"✓ Can have instance variables (state)"}),e.jsx("text",{x:"20",y:"170",fill:"#cbd5e1",fontSize:"13",children:"✓ Can have concrete methods"}),e.jsx("text",{x:"20",y:"195",fill:"#cbd5e1",fontSize:"13",children:"✓ Can have static methods"}),e.jsx("text",{x:"20",y:"220",fill:"#cbd5e1",fontSize:"13",children:"✓ Can extend another class (abstract/concrete)"}),e.jsx("text",{x:"20",y:"245",fill:"#cbd5e1",fontSize:"13",children:"✓ Can implement multiple interfaces"}),e.jsx("rect",{x:"20",y:"265",width:"320",height:"40",rx:"6",fill:"#f97316",opacity:"0.2"}),e.jsx("text",{x:"180",y:"290",textAnchor:"middle",fill:"#fdba74",fontSize:"12",fontWeight:"bold",children:"Used as: Blueprint / Template"})]}),e.jsxs("g",{transform:"translate(380, 140)",children:[e.jsx("circle",{cx:"30",cy:"30",r:"35",fill:"#ef4444"}),e.jsx("text",{x:"30",y:"36",textAnchor:"middle",fill:"white",fontSize:"18",fontWeight:"bold",children:"VS"})]}),e.jsxs("g",{transform:"translate(440, 0)",children:[e.jsx("rect",{x:"0",y:"0",width:"340",height:"320",rx:"15",fill:"#0f172a",className:"dark:fill-gray-900 fill-gray-50",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"170",y:"30",textAnchor:"middle",fill:"#6ee7b7",fontSize:"16",fontWeight:"bold",children:"CONCRETE CLASS"}),e.jsx("line",{x1:"15",y1:"45",x2:"325",y2:"45",stroke:"#10b981",strokeWidth:"1"}),e.jsx("text",{x:"20",y:"70",fill:"#cbd5e1",fontSize:"13",children:"✓ Can be instantiated (new)"}),e.jsx("text",{x:"20",y:"95",fill:"#cbd5e1",fontSize:"13",children:"✓ All methods have bodies (no abstract)"}),e.jsx("text",{x:"20",y:"120",fill:"#cbd5e1",fontSize:"13",children:"✓ Can have constructors"}),e.jsx("text",{x:"20",y:"145",fill:"#cbd5e1",fontSize:"13",children:"✓ Can have instance variables"}),e.jsx("text",{x:"20",y:"170",fill:"#cbd5e1",fontSize:"13",children:"✓ Can have any methods (concrete, static, final)"}),e.jsx("text",{x:"20",y:"195",fill:"#cbd5e1",fontSize:"13",children:"✓ Can extend another class"}),e.jsx("text",{x:"20",y:"220",fill:"#cbd5e1",fontSize:"13",children:"✓ Can implement multiple interfaces"}),e.jsx("text",{x:"20",y:"245",fill:"#cbd5e1",fontSize:"13",children:"✓ Can be final (no further extension)"}),e.jsx("rect",{x:"20",y:"265",width:"300",height:"40",rx:"6",fill:"#10b981",opacity:"0.2"}),e.jsx("text",{x:"170",y:"290",textAnchor:"middle",fill:"#6ee7b7",fontSize:"12",fontWeight:"bold",children:"Used as: Ready-to-use object"})]})]})})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-center text-sm text-gray-600 dark:text-gray-400 mt-4",children:[e.jsxs("div",{className:"p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-all",children:[e.jsx("span",{className:"font-medium text-orange-600",children:"Abstract Class"}),e.jsx("br",{}),'"Incomplete — must be extended"']}),e.jsxs("div",{className:"p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-all",children:[e.jsx("span",{className:"font-medium text-green-600",children:"Concrete Class"}),e.jsx("br",{}),'"Complete — ready to use"']})]})]}),e.jsxs("section",{className:"bg-white/60 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 animate-fadeSlideUp",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-blue-500 pl-4 mb-4",children:"Side-by-Side Comparison"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"min-w-full text-sm text-left text-gray-700 dark:text-gray-300",children:[e.jsx("thead",{className:"text-xs uppercase bg-gray-100 dark:bg-gray-700",children:e.jsxs("tr",{children:[e.jsx("th",{className:"px-4 py-3",children:"Feature"}),e.jsx("th",{className:"px-4 py-3 text-orange-600 dark:text-orange-400",children:"Abstract Class"}),e.jsx("th",{className:"px-4 py-3 text-green-600 dark:text-green-400",children:"Concrete Class"})]})}),e.jsxs("tbody",{className:"divide-y divide-gray-200 dark:divide-gray-700",children:[e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-800/50",children:[e.jsx("td",{className:"px-4 py-2 font-medium",children:"Instantiation"}),e.jsx("td",{className:"px-4 py-2 text-red-600",children:"❌ Not allowed"}),e.jsx("td",{className:"px-4 py-2 text-green-600",children:"✅ Allowed (new)"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-800/50",children:[e.jsx("td",{className:"px-4 py-2 font-medium",children:"Abstract Methods"}),e.jsx("td",{className:"px-4 py-2",children:"✅ Can have (0 or more)"}),e.jsx("td",{className:"px-4 py-2",children:"❌ Cannot have any"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-800/50",children:[e.jsx("td",{className:"px-4 py-2 font-medium",children:"Constructors"}),e.jsx("td",{className:"px-4 py-2",children:"✅ Allowed (called via super)"}),e.jsx("td",{className:"px-4 py-2",children:"✅ Allowed"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-800/50",children:[e.jsx("td",{className:"px-4 py-2 font-medium",children:"Instance Variables"}),e.jsx("td",{className:"px-4 py-2",children:"✅ Allowed"}),e.jsx("td",{className:"px-4 py-2",children:"✅ Allowed"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-800/50",children:[e.jsx("td",{className:"px-4 py-2 font-medium",children:"Concrete Methods"}),e.jsx("td",{className:"px-4 py-2",children:"✅ Allowed"}),e.jsx("td",{className:"px-4 py-2",children:"✅ Allowed"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-800/50",children:[e.jsx("td",{className:"px-4 py-2 font-medium",children:"Static Methods"}),e.jsx("td",{className:"px-4 py-2",children:"✅ Allowed"}),e.jsx("td",{className:"px-4 py-2",children:"✅ Allowed"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-800/50",children:[e.jsx("td",{className:"px-4 py-2 font-medium",children:"Final Modifier"}),e.jsx("td",{className:"px-4 py-2",children:"❌ Not allowed on class"}),e.jsx("td",{className:"px-4 py-2",children:"✅ Allowed (prevents extension)"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-800/50",children:[e.jsx("td",{className:"px-4 py-2 font-medium",children:"Purpose"}),e.jsx("td",{className:"px-4 py-2",children:"Blueprint / Template"}),e.jsx("td",{className:"px-4 py-2",children:"Ready-to-use object"})]})]})]})})]}),e.jsxs("section",{className:"bg-white/60 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 animate-fadeSlideUp",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-green-500 pl-4 mb-4",children:"Code Comparison"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:"See the difference in syntax and usage:"}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(t,{fileModule:E,title:"ComparisonDemo.java",highlightLines:[4,5,6,9,10,11,14,15,16]}),e.jsx(t,{fileModule:T,title:"AbstractVsConcrete.java",highlightLines:[4,5,6,10,11,12,16,17,18]}),e.jsx(t,{fileModule:R,title:"WhenToUseWhat.java",highlightLines:[4,5,6,9,10,11,14,15,16]})]}),e.jsx("div",{className:"mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:e.jsxs("p",{className:"text-sm",children:["💡 ",e.jsx("strong",{children:"Key Insight:"})," The abstract class defines a contract and provides common code. The concrete class completes the contract and can be instantiated."]})})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeSlideUp",children:[e.jsxs("div",{className:"bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 rounded-xl p-5 border border-orange-200 dark:border-orange-800 hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-semibold flex items-center gap-2",children:"📐 Use Abstract Class When..."}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 mt-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["You want to provide a ",e.jsx("strong",{children:"common base"})," with shared code and state."]}),e.jsx("li",{children:"You need to enforce that subclasses implement certain methods."}),e.jsx("li",{children:'You have a clear "is-a" hierarchy with natural parent-child relationships.'}),e.jsxs("li",{children:["You want to define a ",e.jsx("strong",{children:"template method"})," algorithm."]}),e.jsx("li",{children:"You need non-final instance variables (state) shared across subclasses."})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-5 border border-green-200 dark:border-green-800 hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-semibold flex items-center gap-2",children:"🏗️ Use Concrete Class When..."}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 mt-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["The class is ",e.jsx("strong",{children:"complete"})," and ready to be instantiated."]}),e.jsx("li",{children:"You don't need to force subclasses to implement anything."}),e.jsx("li",{children:"You want to create utility classes (like Math, Collections)."}),e.jsxs("li",{children:["The class represents a ",e.jsx("strong",{children:"leaf node"})," in an inheritance hierarchy."]}),e.jsxs("li",{children:["You want to mark the class as ",e.jsx("code",{children:"final"})," to prevent extension."]})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeSlideUp",children:[e.jsxs("div",{className:"bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 rounded-xl p-5 border border-yellow-200 dark:border-yellow-800 hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-semibold flex items-center gap-2",children:"💎 Tips & Tricks"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 mt-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["Start with a concrete class, then ",e.jsx("strong",{children:"refactor to abstract"})," when you see duplication across subclasses."]}),e.jsxs("li",{children:["Use abstract classes for ",e.jsx("strong",{children:"framework hooks"})," (methods that subclasses must implement)."]}),e.jsxs("li",{children:["Concrete classes can be ",e.jsx("strong",{children:"final"})," to prevent misuse through inheritance."]}),e.jsxs("li",{children:["Prefer ",e.jsx("strong",{children:"interfaces"})," for pure contracts; abstract classes for code reuse."]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 rounded-xl p-5 border border-red-200 dark:border-red-800 hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-semibold flex items-center gap-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 mt-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Making a class abstract unnecessarily"})," — if it can be concrete, make it concrete."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Leaving abstract methods unimplemented"})," in a concrete subclass → compiler error."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Trying to instantiate an abstract class"}),' → "Cannot instantiate the type".']}),e.jsxs("li",{children:[e.jsx("strong",{children:"Overusing abstract classes"})," when composition or interfaces would be simpler."]})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeSlideUp",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md border-l-4 border-green-500",children:[e.jsx("h3",{className:"text-xl font-semibold",children:"✅ Best Practices"}),e.jsxs("ul",{className:"space-y-2 mt-2 text-gray-700 dark:text-gray-300 list-disc list-inside",children:[e.jsxs("li",{children:["Keep abstract classes ",e.jsx("strong",{children:"small and focused"})," — one clear responsibility."]}),e.jsx("li",{children:"Document why a class is abstract and what subclasses must implement."}),e.jsxs("li",{children:["Prefer ",e.jsx("strong",{children:"concrete classes"})," by default; only make classes abstract when needed."]}),e.jsx("li",{children:"Use meaningful class names that reflect the abstraction level."})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md border-l-4 border-blue-500",children:[e.jsx("h3",{className:"text-xl font-semibold",children:"📋 Mini Checklist"}),e.jsxs("ul",{className:"space-y-2 mt-2 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"✔️ Does the class need to be instantiated? → Concrete."}),e.jsx("li",{children:"✔️ Does it have abstract methods? → Must be abstract."}),e.jsx("li",{children:"✔️ Should it serve only as a base class? → Consider abstract."}),e.jsx("li",{children:"✔️ Is it a leaf in the hierarchy? → Probably concrete."})]})]})]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800/60 rounded-xl p-5 border-l-8 border-indigo-400 animate-fadeSlideUp",children:[e.jsx("h3",{className:"font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-2",children:"🧠 Think about..."}),e.jsx("p",{className:"italic text-gray-700 dark:text-gray-300 mt-1",children:"If a class has no abstract methods but is marked abstract, can you instantiate it? No — the abstract keyword alone prevents instantiation. When would you do that? (Hint: when you want a class to be only a base class, even if fully implemented.)"}),e.jsx("p",{className:"text-sm text-gray-500 mt-2",children:"Try converting an abstract class to concrete by removing the abstract keyword. What changes? Now try to instantiate it."})]}),e.jsx("div",{className:"animate-fadeSlideUp",children:e.jsx(s,{title:"Abstract Class vs Concrete Class - FAQs",questions:N})}),e.jsx("div",{className:"animate-fadeSlideUp mt-8",children:e.jsx(n,{note:"Students often struggle with when to make a class abstract. A simple rule: if you find yourself saying 'I don't want anyone to instantiate this class directly,' make it abstract. Use real examples: Vehicle (abstract), Car (concrete). Have students practice by taking a concrete class hierarchy and identifying which classes should be abstract. Emphasize that abstract classes are a design choice, not a technical necessity."})})]})]})},U=Object.freeze(Object.defineProperty({__proto__:null,default:O},Symbol.toStringTag,{value:"Module"}));export{W as T,q as a,z as b,L as c,U as d};
