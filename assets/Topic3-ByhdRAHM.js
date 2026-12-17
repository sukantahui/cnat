import{j as e}from"./vendor-react-core-Ba_IschW.js";import{I as t}from"./IcseTopicLayout-CB0J2e6q.js";import"./JavaFileLoader-DHCT965U.js";import"./JavaCodeBlock-DlEBHQMc.js";import"./vendor-prism-COBEp15Y.js";import"./FAQTemplate-mYOw9Xf1.js";import"./PlainTextPrint-She3ui1D.js";import"./TeacherSukantaHui-CLQEutzX.js";import"./vendor-icons-DdfzmWoK.js";const a="001_002_class-as-basis-of-computation",s=`// Instance Variables vs Static (Class) Variables inside a Class
class SchoolCounter {
    String studentName;              // Instance variable: separate copy per object
    static String school = "Barrackpore High"; // Class variable: ONE shared copy!
    static int totalStudents = 0;

    SchoolCounter(String name) {
        studentName = name;
        totalStudents++;             // Increments the single shared counter
    }

    void display() {
        System.out.println(studentName + " @ " + school + " (Total=" + totalStudents + ")");
    }

    public static void main(String[] args) {
        SchoolCounter s1 = new SchoolCounter("Swadeep");
        SchoolCounter s2 = new SchoolCounter("Tuhina");
        s1.display();
        s2.display();
    }
}`,o=[{id:1,question:"How many copies of a `static` (class) variable exist when 5 objects of that class are created?",options:["Exactly ONE single copy shared by all 5 objects","5 separate copies (one per object)","0 copies until main() ends","50 copies"],answer:"Exactly ONE single copy shared by all 5 objects",explanation:"Static variables belong to the Class itself, not individual instances — all objects read and update the same single memory slot."},{id:2,question:"Can a `static` method (`main()`) directly access a non-static instance variable without creating an object?",options:["No! Compile error ('non-static variable cannot be referenced from a static context') — you must create an object first","Yes, always allowed directly","Only if the variable is double","Only inside while loops"],answer:"No! Compile error ('non-static variable cannot be referenced from a static context') — you must create an object first",explanation:"Instance fields belong to specific objects, so a static method needs an object reference (`obj.field`) to know which object's copy to read."},{id:3,question:"How is a static member preferably accessed from outside its class?",options:["ClassName.staticMember (e.g. Math.sqrt(16))","Only via new","Without any prefix outside the class","Using this keyword"],answer:"ClassName.staticMember (e.g. Math.sqrt(16))",explanation:"`Math.sqrt()`, `Character.isDigit()`, and `Integer.parseInt()` are all static methods called using the class name!"}],i=`ICSE CLASS X · UNIT 2: CLASS AS THE BASIS OF ALL COMPUTATION
TOPIC 3: INSTANCE VARIABLES VS STATIC (CLASS) VARIABLES

1. Instance Variable (Non-Static Data Member):
   - Declared inside class without 'static'.
   - Every object receives its OWN separate copy.
   - Created when 'new' runs; destroyed when object is garbage collected.

2. Class Variable (Static Data Member):
   - Declared inside class WITH 'static'.
   - Single shared copy across ALL objects of the class.
   - Accessed via ClassName.variableName (e.g. SchoolCounter.totalStudents).`;function h(){return e.jsx(t,{moduleSlug:a,topicIndex:3,categoryLabel:"Class as Basis of All Computation",title:"Variables & Methods Inside a Class: Instance vs Static Members",subtitle:"Clearly distinguish per-object Instance Variables from shared `static` Class Variables — a classic Section A ICSE output-prediction trap!",signatureProto:`String name;          // Instance variable (1 per object)
static int count = 0; // Class variable (1 shared across entire class)`,returnDesc:"Instance fields isolate each object's values; `static` fields share global class totals and counters.",scopeDesc:"ICSE 2027 Unit 2: Section A Output Questions & Static Context Compiler Rules",scenarioText:"Every student in a classroom has their OWN roll number and marks (Instance variables), while ALL students share ONE common school name and ONE classroom blackboard (Static Class variables). Writing on the blackboard affects everyone!",comparisonRows:{title:"Instance Variable vs Static (Class) Variable",headers:["Property","Instance Variable","Static (Class) Variable"],rows:[["Keyword","No `static` keyword","Declared using `static`"],["Copies in Memory","One separate copy per object created","Single shared copy for the whole class"],["Lifetime","Exists while its object exists on Heap","Exists from class load until program terminates"],["How to Call","Using object reference (`s1.marks`)","Using ClassName (`SchoolCounter.school`)"]]},javaCode:s,javaTitle:"SchoolCounterStaticDemo.java",highlightLines:[3,4,9,17,18],questions:o,faqTitle:"Topic 3 Mastery Check: Instance vs Static Members",noteText:i,noteTitle:"Unit 2 Topic 3 Revision Note: Instance vs Static",noteDownloadName:"001_002_topic3_instance_vs_static.txt",teacherNote:"Notice how `SchoolCounter` starts `totalStudents = 0` once, and creating two objects prints `(Total=2)` for both `s1.display()` and `s2.display()`! That single-line dry-run often shows up in ICSE Section A output questions. — Sukanta Hui"})}export{h as default};
