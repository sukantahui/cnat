import{b as l,j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as o,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const c=`import java.io.*;\r
import javax.servlet.*;\r
import javax.servlet.http.*;\r
import java.util.logging.Logger;\r
\r
public class LoggingFilter implements Filter {\r
    private static final Logger log = Logger.getLogger(LoggingFilter.class.getName());\r
\r
    @Override\r
    public void init(FilterConfig filterConfig) throws ServletException {\r
        log.info("LoggingFilter initialized");\r
    }\r
\r
    @Override\r
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)\r
            throws IOException, ServletException {\r
        HttpServletRequest req = (HttpServletRequest) request;\r
        long start = System.nanoTime();\r
        log.info("Request URL: " + req.getRequestURL() + ", Method: " + req.getMethod());\r
        chain.doFilter(request, response);\r
        long end = System.nanoTime();\r
        log.info("Request processed in " + (end - start) / 1_000_000 + " ms");\r
    }\r
\r
    @Override\r
    public void destroy() {\r
        log.info("LoggingFilter destroyed");\r
    }\r
}`,d=`import java.io.*;\r
import javax.servlet.*;\r
import javax.servlet.http.*;\r
\r
public class AuthenticationFilter implements Filter {\r
    @Override\r
    public void init(FilterConfig filterConfig) throws ServletException {}\r
\r
    @Override\r
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)\r
            throws IOException, ServletException {\r
        HttpServletRequest req = (HttpServletRequest) request;\r
        HttpServletResponse res = (HttpServletResponse) response;\r
        HttpSession session = req.getSession(false);\r
        boolean loggedIn = (session != null && session.getAttribute("user") != null);\r
        String loginURI = req.getContextPath() + "/login.html";\r
\r
        boolean isLoginRequest = req.getRequestURI().equals(loginURI);\r
        boolean isLoginAction = req.getRequestURI().endsWith("/login");\r
\r
        if (loggedIn || isLoginRequest || isLoginAction) {\r
            chain.doFilter(request, response);\r
        } else {\r
            res.sendRedirect(loginURI);\r
        }\r
    }\r
\r
    @Override\r
    public void destroy() {}\r
}`,h=`<web-app xmlns="http://xmlns.jcp.org/xml/ns/javaee"\r
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\r
         xsi:schemaLocation="http://xmlns.jcp.org/xml/ns/javaee \r
         http://xmlns.jcp.org/xml/ns/javaee/web-app_4_0.xsd"\r
         version="4.0">\r
    \r
    <filter>\r
        <filter-name>LoggingFilter</filter-name>\r
        <filter-class>com.example.LoggingFilter</filter-class>\r
    </filter>\r
    <filter-mapping>\r
        <filter-name>LoggingFilter</filter-name>\r
        <url-pattern>/*</url-pattern>\r
    </filter-mapping>\r
\r
    <filter>\r
        <filter-name>AuthFilter</filter-name>\r
        <filter-class>com.example.AuthenticationFilter</filter-class>\r
        <init-param>\r
            <param-name>excludeUrls</param-name>\r
            <param-value>/login,/register,/public</param-value>\r
        </init-param>\r
    </filter>\r
    <filter-mapping>\r
        <filter-name>AuthFilter</filter-name>\r
        <url-pattern>/dashboard/*</url-pattern>\r
        <url-pattern>/profile/*</url-pattern>\r
    </filter-mapping>\r
</web-app>`,x=`import java.io.*;\r
import javax.servlet.*;\r
import javax.servlet.annotation.*;\r
import javax.servlet.http.*;\r
\r
@WebFilter(urlPatterns = { "/*" }, filterName = "EncodingFilter", initParams = {\r
    @WebInitParam(name = "encoding", value = "UTF-8")\r
})\r
public class EncodingFilter implements Filter {\r
    private String encoding;\r
\r
    @Override\r
    public void init(FilterConfig config) throws ServletException {\r
        encoding = config.getInitParameter("encoding");\r
    }\r
\r
    @Override\r
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)\r
            throws IOException, ServletException {\r
        request.setCharacterEncoding(encoding);\r
        response.setCharacterEncoding(encoding);\r
        chain.doFilter(request, response);\r
    }\r
\r
    @Override\r
    public void destroy() {}\r
}`,p=`// web.xml order determines chain order\r
// First: LoggingFilter logs incoming request time\r
// Second: AuthenticationFilter checks session\r
// Third: CompressionFilter compresses response if client accepts gzip\r
\r
public class ChainedFiltersDemo {\r
    // No actual code – just demonstrating concept\r
    // In real filters, each filter calls chain.doFilter() to continue.\r
}`,m=[{question:"What is the purpose of a filter in Java servlets?",shortAnswer:"Filters intercept requests and responses to perform cross‑cutting tasks like logging, authentication, and encoding.",explanation:"Filters allow pre‑processing and post‑processing of requests without modifying servlet code.",hint:"Think of filters as reusable interceptors.",level:"basic",codeExample:"class MyFilter implements Filter { public void doFilter(...) { ... chain.doFilter(...); } }"},{question:"What method must a filter call to pass the request to the next entity?",shortAnswer:"chain.doFilter(request, response)",explanation:"Without calling doFilter(), the request processing stops.",level:"basic",codeExample:"chain.doFilter(request, response);"},{question:"How do you configure a filter without web.xml?",shortAnswer:"Use the @WebFilter annotation on the filter class.",explanation:'Servlet 3.0+ supports annotations, e.g., @WebFilter("/*").',level:"intermediate"}],u=()=>{const r=l.useRef([]);return l.useEffect(()=>{const t=new IntersectionObserver(s=>{s.forEach(i=>{i.isIntersecting&&(i.target.classList.add("animate-slide-up"),t.unobserve(i.target))})},{threshold:.1});return r.current.forEach(s=>{s&&t.observe(s)}),()=>t.disconnect()},[]),e.jsx("div",{className:"dark min-h-screen bg-gray-950 text-gray-100 font-sans leading-relaxed p-6 md:p-10",children:e.jsxs("div",{className:"max-w-5xl mx-auto space-y-12",children:[e.jsxs("header",{className:"text-center space-y-4 animate-slide-up",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent",children:"Filters"}),e.jsx("p",{className:"text-lg text-gray-300 max-w-2xl mx-auto",children:"Intercept, pre‑process, and post‑process HTTP requests and responses – cleanly separating cross‑cutting concerns."})]}),e.jsxs("section",{ref:t=>r.current[0]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10",children:[e.jsxs("h2",{className:"text-2xl font-semibold text-purple-400 flex items-center gap-2",children:[e.jsx("span",{children:"🔄"})," What is a Filter?"]}),e.jsxs("p",{className:"mt-3 text-gray-300",children:["A filter is a Java component that intercepts requests ",e.jsx("strong",{children:"before"})," they reach a servlet (or JSP) and can also intercept responses ",e.jsx("strong",{children:"after"})," the servlet processes them. Filters are ideal for cross‑cutting concerns: logging, authentication, compression, character encoding, and request wrapping."]}),e.jsxs("p",{className:"mt-3 text-gray-300",children:["Filters are configured in ",e.jsx("code",{children:"web.xml"})," or via the ",e.jsx("code",{children:"@WebFilter"})," annotation. Multiple filters can be chained in a defined order."]}),e.jsx("div",{className:"mt-4 p-4 bg-gray-800/50 rounded-xl border-l-4 border-purple-500",children:e.jsxs("p",{className:"text-sm italic text-gray-300",children:["📘 ",e.jsx("strong",{children:"Real‑world analogy:"})," At Ichapur Public School, before students (requests) enter the exam hall (servlet), they pass through a security check (filter). After the exam, their answer sheets (response) pass through a scanning process (another filter). Filters are reusable and applied to many servlets."]})})]}),e.jsxs("section",{ref:t=>r.current[1]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-purple-400",children:"⛓️ Filter Chain Processing"}),e.jsx("div",{className:"mt-6 flex justify-center",children:e.jsxs("svg",{viewBox:"0 0 800 160",className:"w-full max-w-4xl h-auto",children:[e.jsx("rect",{x:"10",y:"30",width:"100",height:"50",rx:"8",fill:"#1e293b",stroke:"#a855f7",strokeWidth:"2"}),e.jsx("text",{x:"60",y:"55",textAnchor:"middle",fill:"#d8b4fe",fontSize:"12",children:"Client"}),e.jsx("text",{x:"60",y:"70",textAnchor:"middle",fill:"#9ca3af",fontSize:"10",children:"Request"}),e.jsx("rect",{x:"160",y:"30",width:"110",height:"50",rx:"8",fill:"#1e293b",stroke:"#a855f7",strokeWidth:"2",children:e.jsx("animate",{attributeName:"opacity",values:"0.7;1;0.7",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"215",y:"50",textAnchor:"middle",fill:"#e9d5ff",fontSize:"12",children:"Filter 1"}),e.jsx("text",{x:"215",y:"65",textAnchor:"middle",fill:"#9ca3af",fontSize:"10",children:"Auth / Log"}),e.jsx("rect",{x:"320",y:"30",width:"110",height:"50",rx:"8",fill:"#1e293b",stroke:"#a855f7",strokeWidth:"2",children:e.jsx("animate",{attributeName:"opacity",values:"0.7;1;0.7",dur:"2s",begin:"0.3s",repeatCount:"indefinite"})}),e.jsx("text",{x:"375",y:"50",textAnchor:"middle",fill:"#e9d5ff",fontSize:"12",children:"Filter 2"}),e.jsx("text",{x:"375",y:"65",textAnchor:"middle",fill:"#9ca3af",fontSize:"10",children:"Encoding"}),e.jsx("rect",{x:"480",y:"30",width:"110",height:"50",rx:"8",fill:"#1e293b",stroke:"#a855f7",strokeWidth:"2",children:e.jsx("animate",{attributeName:"opacity",values:"0.7;1;0.7",dur:"2s",begin:"0.6s",repeatCount:"indefinite"})}),e.jsx("text",{x:"535",y:"50",textAnchor:"middle",fill:"#e9d5ff",fontSize:"12",children:"Filter 3"}),e.jsx("text",{x:"535",y:"65",textAnchor:"middle",fill:"#9ca3af",fontSize:"10",children:"Compress"}),e.jsx("rect",{x:"640",y:"30",width:"110",height:"50",rx:"8",fill:"#1e293b",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"695",y:"55",textAnchor:"middle",fill:"#6ee7b7",fontSize:"12",children:"Servlet"}),e.jsx("text",{x:"695",y:"70",textAnchor:"middle",fill:"#9ca3af",fontSize:"10",children:"Business logic"}),e.jsx("line",{x1:"110",y1:"55",x2:"158",y2:"55",stroke:"#a855f7",strokeWidth:"2",markerEnd:"url(#arrowF)"}),e.jsx("line",{x1:"270",y1:"55",x2:"318",y2:"55",stroke:"#a855f7",strokeWidth:"2",markerEnd:"url(#arrowF)"}),e.jsx("line",{x1:"430",y1:"55",x2:"478",y2:"55",stroke:"#a855f7",strokeWidth:"2",markerEnd:"url(#arrowF)"}),e.jsx("line",{x1:"590",y1:"55",x2:"638",y2:"55",stroke:"#10b981",strokeWidth:"2",markerEnd:"url(#arrowF)"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrowF",markerWidth:"8",markerHeight:"8",refX:"6",refY:"4",orient:"auto",children:e.jsx("polygon",{points:"0 0, 8 4, 0 8",fill:"#a855f7"})})}),e.jsx("path",{d:"M695 90 L640 90 L590 90 L480 90 L430 90 L320 90 L270 90 L160 90 L110 90",fill:"none",stroke:"#f59e0b",strokeWidth:"1.5",strokeDasharray:"4,4",markerEnd:"url(#arrowRet)"}),e.jsx("text",{x:"350",y:"110",textAnchor:"middle",fill:"#fcd34d",fontSize:"10",children:"Response flows back through filters in reverse order"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrowRet",markerWidth:"6",markerHeight:"6",refX:"4",refY:"3",orient:"auto",children:e.jsx("polygon",{points:"0 0, 6 3, 0 6",fill:"#f59e0b"})})})]})}),e.jsx("p",{className:"text-center text-gray-400 text-sm mt-2",children:"Filters execute sequentially; after the servlet finishes, the response goes back through the filters in reverse order."})]}),e.jsxs("section",{ref:t=>r.current[2]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-purple-400",children:"⚙️ Filter API & Lifecycle"}),e.jsxs("p",{className:"mt-3 text-gray-300",children:["A filter must implement the ",e.jsx("code",{children:"javax.servlet.Filter"})," interface with three methods:"]}),e.jsxs("ul",{className:"list-disc list-inside text-gray-300 mt-2 space-y-1",children:[e.jsxs("li",{children:[e.jsx("code",{children:"void init(FilterConfig filterConfig)"})," – called once when the filter is loaded (initialisation)."]}),e.jsxs("li",{children:[e.jsx("code",{children:"void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)"})," – core logic; call ",e.jsx("code",{children:"chain.doFilter()"})," to pass to next filter/servlet."]}),e.jsxs("li",{children:[e.jsx("code",{children:"void destroy()"})," – called before removal."]})]}),e.jsx("div",{className:"mt-5",children:e.jsx(n,{fileModule:c,title:"LoggingFilter.java – Basic Filter Implementation",highlightLines:[10,12,13,18]})})]}),e.jsxs("section",{ref:t=>r.current[3]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-purple-400",children:"📌 Configuring Filters"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-mono text-purple-300",children:"1. Using web.xml"}),e.jsx("p",{className:"text-gray-300",children:"Define filter and filter-mapping elements."}),e.jsx("div",{className:"mt-2",children:e.jsx(n,{fileModule:h,title:"WEB-INF/web.xml (Filter Mapping)",highlightLines:[2,3,8,9,10]})})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-mono text-purple-300",children:"2. Using @WebFilter Annotation (Servlet 3.0+)"}),e.jsx("p",{className:"text-gray-300",children:"Simpler, no XML needed."}),e.jsx("div",{className:"mt-2",children:e.jsx(n,{fileModule:x,title:"AnnotationFilter.java – @WebFilter Example",highlightLines:[5,6,7]})})]})]}),e.jsx("div",{className:"mt-4 p-3 bg-purple-950/30 border-l-4 border-purple-500 rounded",children:e.jsxs("p",{className:"text-sm text-gray-200",children:["💡 ",e.jsx("strong",{children:"Tip:"})," For URL patterns, use ",e.jsx("code",{children:"urlPatterns"})," attribute (e.g., ",e.jsx("code",{children:'@WebFilter("/*")'}),"). You can also specify servlet names via ",e.jsx("code",{children:"servletNames"}),"."]})})]}),e.jsxs("section",{ref:t=>r.current[4]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-purple-400",children:"🔐 Real-world Filter Examples"}),e.jsxs("div",{className:"space-y-6 mt-4",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl text-purple-300",children:"Authentication Filter"}),e.jsx("p",{className:"text-gray-300",children:"Check if user is logged in; otherwise redirect to login page."}),e.jsx(n,{fileModule:d,title:"AuthenticationFilter.java",highlightLines:[12,13,14,18]})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl text-purple-300",children:"Chaining Multiple Filters"}),e.jsx("p",{className:"text-gray-300",children:"Order matters. Logging → Auth → Compression."}),e.jsx(n,{fileModule:p,title:"ChainedFiltersDemo.java (Conceptual)",highlightLines:[8,9,10]})]})]})]}),e.jsxs("section",{className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-purple-400",children:"📦 FilterConfig – Getting Init Parameters"}),e.jsxs("p",{className:"mt-3 text-gray-300",children:["Similar to ServletConfig, ",e.jsx("code",{children:"FilterConfig"})," provides ",e.jsx("code",{children:"getInitParameter()"})," to read filter-specific parameters defined in ",e.jsx("code",{children:"web.xml"})," or via ",e.jsx("code",{children:"@WebFilter(initParams = ...)"}),"."]}),e.jsx("div",{className:"mt-3 p-3 bg-gray-800 rounded-lg",children:e.jsxs("p",{className:"font-mono text-sm",children:["// In web.xml: <init-param><param-name>excludePages</param-name><param-value>/login,/register</param-value></init-param>",e.jsx("br",{}),'// In filter: String exclude = filterConfig.getInitParameter("excludePages");']})})]}),e.jsxs("section",{ref:t=>r.current[5]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-purple-400",children:"⚠️ Common Pitfalls (Beginners)"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-300 mt-3",children:[e.jsxs("li",{children:[e.jsxs("strong",{children:["Forgetting ",e.jsx("code",{children:"chain.doFilter()"}),":"]})," Without calling it, the request won't proceed – stuck filter."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Modifying response after committing:"})," Once response is committed, adding headers or changing status fails."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Incorrect order of filters:"})," Authentication should come before logging sensitive data, etc."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Not handling exceptions in ",e.jsx("code",{children:"doFilter()"}),":"]})," Uncaught exceptions break the chain – wrap in try/catch and log appropriately."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Using ",e.jsx("code",{children:"HttpServletRequest"}),"/",e.jsx("code",{children:"HttpServletResponse"})," casting without checking:"]})," Filters can be applied to non-HTTP requests (e.g., JSP includes). Safe cast: ",e.jsx("code",{children:"if (request instanceof HttpServletRequest)"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Performance issues:"})," Heavy operations in a filter (e.g., DB calls) for every request degrade performance."]})]})]}),e.jsxs("section",{ref:t=>r.current[6]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-purple-400",children:"✅ Best Practices (Industry)"}),e.jsxs("ul",{className:"list-decimal list-inside space-y-2 text-gray-300 mt-3",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Keep filters lightweight and fast"})," – cache initialised data, avoid I/O per request."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Use filter for cross‑cutting concerns only"})," – logging, security, encoding, compression, caching."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Define order explicitly"})," – use ",e.jsx("code",{children:"<filter-mapping>"})," order in web.xml or ",e.jsx("code",{children:"@WebFilter"})," with ",e.jsx("code",{children:"filterName"})," and ordering rules (Servlet 3.0+)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Provide init parameters for configuration"})," – e.g., exclude paths, log level."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Always call ",e.jsx("code",{children:"chain.doFilter()"})," inside a try‑finally"]})," to ensure cleanup (e.g., timing)."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Use ",e.jsx("code",{children:"HttpServletResponseWrapper"})," to modify response content"]})," (advanced use: add headers, compress)."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Register filters for specific URL patterns, not ",e.jsx("code",{children:"/*"})," unnecessarily"]})," – reduces overhead."]})]})]}),e.jsxs("section",{ref:t=>r.current[7]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-purple-400",children:"📋 Mini Checklist"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3 mt-4",children:["✅ Implement Filter interface with init, doFilter, destroy","✅ Call chain.doFilter() to proceed","✅ Define filter mapping (web.xml or @WebFilter)","✅ Understand filter lifecycle (init once per app)","✅ Use FilterConfig to read init parameters","✅ Order filters logically (auth before logging)","✅ Test with different URL patterns (/*, *.do, /admin/*)","✅ Avoid heavy operations inside doFilter","✅ Handle exceptions inside doFilter","✅ Use response wrappers for advanced modifications"].map((t,s)=>e.jsxs("div",{className:"flex items-center gap-2 text-gray-200 text-sm",children:[e.jsx("span",{className:"text-purple-400",children:"✓"})," ",t]},s))})]}),e.jsxs("section",{ref:t=>r.current[8]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-purple-500/30",children:[e.jsx("h2",{className:"text-xl font-semibold text-purple-400",children:"🧠 Hints – Think Like a Pro"}),e.jsxs("ul",{className:"space-y-2 text-gray-300 italic",children:[e.jsxs("li",{children:["🔍 ",e.jsx("strong",{children:"Observe carefully:"})," Add a logging filter to your app – see console output for every request. Notice the order if you add two filters."]}),e.jsxs("li",{children:["⚙️ ",e.jsx("strong",{children:"Try changing:"})," Swap filter mappings order in web.xml – how does the output change?"]}),e.jsxs("li",{children:["📂 ",e.jsx("strong",{children:"Think about:"})," Why does ",e.jsx("code",{children:"chain.doFilter()"})," need to be called exactly once? What happens if you call it twice?"]}),e.jsxs("li",{children:["🧩 ",e.jsx("strong",{children:"Debug:"})," A filter is not executing – check mapping URL pattern, annotation presence, and application deployment (ensure classes compiled)."]})]})]}),e.jsxs("section",{className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-purple-400",children:"📚 Filter Ordering (Servlet 3.0+)"}),e.jsxs("p",{className:"text-gray-300",children:["When using annotations, order is not guaranteed. Use ",e.jsx("code",{children:"web.xml"})," for explicit ordering, or add ",e.jsx("code",{children:"<absolute-ordering>"})," element. Alternatively, use ",e.jsx("code",{children:"@WebFilter"})," with ",e.jsx("code",{children:"filterName"})," and ",e.jsx("code",{children:"@ServletFilter"})," (JSR 375) for security filters."]})]}),e.jsx(o,{title:"Servlet Filters FAQs",questions:m}),e.jsx("div",{className:"mt-8",children:e.jsx(a,{note:"Filters are one of the most powerful yet underused features in servlets. Students often underestimate their importance. Show them real examples: request logging, authentication, setting character encoding (UTF-8 for all responses), and caching headers. Emphasise that filters are not business logic – they are infrastructure. A common exercise: build a filter that measures request processing time and logs slow requests. Remind them to always call chain.doFilter() and to be careful with response commits. Also, encourage using annotations for quick prototyping, but web.xml for enterprise apps where ordering matters."})}),e.jsx("footer",{className:"text-center text-gray-500 text-sm pt-8 border-t border-gray-800",children:"Topic 5: Filters – Part of Servlet Mastery Series"})]})})},Q=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),g=`import java.io.*;\r
import javax.servlet.*;\r
import javax.servlet.http.*;\r
import javax.servlet.annotation.*;\r
\r
@WebServlet("/upload")\r
@MultipartConfig(\r
    location = "/var/tmp/uploads",\r
    maxFileSize = 5 * 1024 * 1024,    // 5 MB\r
    maxRequestSize = 10 * 1024 * 1024 // 10 MB\r
)\r
public class FileUploadServlet extends HttpServlet {\r
    private static final String UPLOAD_DIR = "/var/web/uploads";\r
\r
    @Override\r
    protected void doPost(HttpServletRequest req, HttpServletResponse resp)\r
            throws ServletException, IOException {\r
        // Ensure upload directory exists\r
        File uploadDir = new File(UPLOAD_DIR);\r
        if (!uploadDir.exists()) uploadDir.mkdirs();\r
\r
        Part filePart = req.getPart("myFile");\r
        String originalFileName = getSubmittedFileName(filePart);\r
        String uniqueFileName = System.currentTimeMillis() + "_" + originalFileName;\r
        String savePath = UPLOAD_DIR + File.separator + uniqueFileName;\r
\r
        filePart.write(savePath);   // Saves to the location specified in @MultipartConfig? No: Part.write uses the location attribute.\r
        // Actually Part.write() uses the @MultipartConfig location value as base directory.\r
        // Better: use filePart.write(savePath) with absolute path? Correct usage: filePart.write(savePath) writes to that exact path.\r
        // So we override the default location.\r
        \r
        // Get description field (ordinary form field)\r
        String desc = req.getParameter("desc");\r
        \r
        resp.setContentType("text/html");\r
        PrintWriter out = resp.getWriter();\r
        out.println("<h2>Uploaded: " + originalFileName + " as " + uniqueFileName + "</h2>");\r
        out.println("<p>Description: " + desc + "</p>");\r
    }\r
    \r
    private String getSubmittedFileName(Part part) {\r
        for (String cd : part.getHeader("Content-Disposition").split(";")) {\r
            if (cd.trim().startsWith("filename")) {\r
                return cd.substring(cd.indexOf('=') + 1).trim().replace("\\"", "");\r
            }\r
        }\r
        return null;\r
    }\r
}`,f=`import java.io.*;\r
import javax.servlet.*;\r
import javax.servlet.http.*;\r
import java.nio.file.*;\r
\r
@WebServlet("/download")\r
public class FileDownloadServlet extends HttpServlet {\r
    private static final String UPLOAD_DIR = "/var/web/uploads";\r
\r
    @Override\r
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)\r
            throws ServletException, IOException {\r
        String fileName = req.getParameter("file");\r
        if (fileName == null || fileName.isEmpty() || fileName.contains("..")) {\r
            resp.sendError(HttpServletResponse.SC_BAD_REQUEST);\r
            return;\r
        }\r
        File file = new File(UPLOAD_DIR, fileName);\r
        if (!file.exists() || !file.isFile()) {\r
            resp.sendError(HttpServletResponse.SC_NOT_FOUND);\r
            return;\r
        }\r
\r
        resp.setContentType(Files.probeContentType(file.toPath()));\r
        resp.setHeader("Content-Disposition", "attachment; filename=\\"" + fileName + "\\"");\r
        resp.setContentLengthLong(file.length());\r
\r
        try (InputStream in = new FileInputStream(file);\r
             OutputStream out = resp.getOutputStream()) {\r
            byte[] buffer = new byte[8192];\r
            int bytesRead;\r
            while ((bytesRead = in.read(buffer)) != -1) {\r
                out.write(buffer, 0, bytesRead);\r
            }\r
        }\r
    }\r
}`,v=`import java.io.*;\r
import javax.servlet.*;\r
import javax.servlet.http.*;\r
import javax.servlet.annotation.*;\r
import java.util.Collection;\r
\r
@WebServlet("/multiUpload")\r
@MultipartConfig(maxFileSize = 10 * 1024 * 1024)\r
public class MultiPartServlet extends HttpServlet {\r
    @Override\r
    protected void doPost(HttpServletRequest req, HttpServletResponse resp)\r
            throws ServletException, IOException {\r
        Collection<Part> parts = req.getParts();\r
        for (Part part : parts) {\r
            if (part.getSubmittedFileName() != null && part.getSize() > 0) {\r
                String fileName = part.getSubmittedFileName();\r
                part.write("/uploads/" + fileName);\r
            }\r
        }\r
        resp.getWriter().println("Uploaded " + parts.size() + " files.");\r
    }\r
}`,y=`<!DOCTYPE html>\r
<html>\r
<head>\r
    <title>File Upload</title>\r
</head>\r
<body>\r
    <form action="upload" method="post" enctype="multipart/form-data">\r
        <label>Select file:</label>\r
        <input type="file" name="myFile" required/><br/>\r
        <label>Description:</label>\r
        <input type="text" name="desc"/><br/>\r
        <input type="submit" value="Upload"/>\r
    </form>\r
</body>\r
</html>`,j=`import java.io.*;\r
import javax.servlet.*;\r
import javax.servlet.http.*;\r
\r
@WebServlet("/fileList")\r
public class FileListServlet extends HttpServlet {\r
    private static final String UPLOAD_DIR = "/var/web/uploads";\r
\r
    @Override\r
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)\r
            throws ServletException, IOException {\r
        File folder = new File(UPLOAD_DIR);\r
        File[] files = folder.listFiles();\r
        resp.setContentType("text/html");\r
        PrintWriter out = resp.getWriter();\r
        out.println("<html><body><ul>");\r
        if (files != null) {\r
            for (File f : files) {\r
                out.println("<li><a href='download?file=" + f.getName() + "'>" + f.getName() + "</a></li>");\r
            }\r
        }\r
        out.println("</ul></body></html>");\r
    }\r
}`,b=[{question:"What is the Part API in Servlet 3.0?",shortAnswer:"A built-in API for processing multipart/form-data file uploads without external libraries.",explanation:"Part objects represent each uploaded file or form field in a multipart request.",hint:"It replaces Apache Commons FileUpload.",level:"basic",codeExample:'Part filePart = request.getPart("fileInput"); filePart.write("/path/saved.txt");'},{question:"Which annotation must be added to a servlet to enable multipart parsing?",shortAnswer:"@MultipartConfig",explanation:"This annotation tells the container to parse the request as multipart/form-data.",hint:"Without it, getPart() throws IllegalStateException.",level:"basic"},{question:"What HTML form attribute is required for file upload?",shortAnswer:"enctype='multipart/form-data'",explanation:"It tells the browser to encode the form as multipart data.",level:"basic"}],S=()=>{const r=l.useRef([]);return l.useEffect(()=>{const t=new IntersectionObserver(s=>{s.forEach(i=>{i.isIntersecting&&(i.target.classList.add("animate-slide-up"),t.unobserve(i.target))})},{threshold:.1});return r.current.forEach(s=>{s&&t.observe(s)}),()=>t.disconnect()},[]),e.jsx("div",{className:"dark min-h-screen bg-gray-950 text-gray-100 font-sans leading-relaxed p-6 md:p-10",children:e.jsxs("div",{className:"max-w-5xl mx-auto space-y-12",children:[e.jsxs("header",{className:"text-center space-y-4 animate-slide-up",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent",children:"File Upload & Download (Part API)"}),e.jsx("p",{className:"text-lg text-gray-300 max-w-2xl mx-auto",children:"Handling multipart form data – upload files, save them, and serve downloads using the built-in Part API (Servlet 3.0+)."})]}),e.jsxs("section",{ref:t=>r.current[0]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/10",children:[e.jsxs("h2",{className:"text-2xl font-semibold text-yellow-400 flex items-center gap-2",children:[e.jsx("span",{children:"📁"})," What is the Part API?"]}),e.jsxs("p",{className:"mt-3 text-gray-300",children:["Before Servlet 3.0, handling file uploads required external libraries like Apache Commons FileUpload. The ",e.jsx("strong",{children:"Part API"})," (",e.jsx("code",{children:"javax.servlet.http.Part"}),") is a built‑in solution that simplifies multipart/form‑data processing. Each uploaded file is represented as a ",e.jsx("code",{children:"Part"})," object, giving you access to the file content, name, size, and headers."]}),e.jsxs("p",{className:"mt-3 text-gray-300",children:["To enable multipart support, annotate your servlet with ",e.jsx("code",{children:"@MultipartConfig"})," or configure it in ",e.jsx("code",{children:"web.xml"}),". The API automatically parses the request and makes parts available via ",e.jsx("code",{children:"request.getParts()"})," or ",e.jsx("code",{children:"request.getPart(name)"}),"."]}),e.jsx("div",{className:"mt-4 p-4 bg-gray-800/50 rounded-xl border-l-4 border-yellow-500",children:e.jsxs("p",{className:"text-sm italic text-gray-300",children:["📘 ",e.jsx("strong",{children:"Real‑world scenario:"})," At Naihati Public School, students upload assignments via a web form. The ",e.jsx("code",{children:"AssignmentUploadServlet"})," uses Part API to save PDFs and images to a server folder. Later, teachers can download the files using a download servlet."]})})]}),e.jsxs("section",{ref:t=>r.current[1]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-yellow-400",children:"🔄 Upload & Download Workflow"}),e.jsx("div",{className:"mt-6 flex justify-center",children:e.jsxs("svg",{viewBox:"0 0 700 200",className:"w-full max-w-3xl h-auto",children:[e.jsx("rect",{x:"20",y:"40",width:"160",height:"60",rx:"8",fill:"#1e293b",stroke:"#eab308",strokeWidth:"2"}),e.jsx("text",{x:"100",y:"65",textAnchor:"middle",fill:"#fef08a",fontSize:"13",children:"HTML Form"}),e.jsx("text",{x:"100",y:"82",textAnchor:"middle",fill:"#9ca3af",fontSize:"11",children:"enctype=multipart/form-data"}),e.jsx("rect",{x:"230",y:"40",width:"160",height:"60",rx:"8",fill:"#1e293b",stroke:"#eab308",strokeWidth:"2",children:e.jsx("animate",{attributeName:"opacity",values:"0.7;1;0.7",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"310",y:"65",textAnchor:"middle",fill:"#fef08a",fontSize:"13",children:"Upload Servlet"}),e.jsx("text",{x:"310",y:"82",textAnchor:"middle",fill:"#9ca3af",fontSize:"11",children:"@MultipartConfig"}),e.jsx("rect",{x:"460",y:"40",width:"180",height:"60",rx:"8",fill:"#1e293b",stroke:"#eab308",strokeWidth:"2",children:e.jsx("animate",{attributeName:"opacity",values:"0.7;1;0.7",dur:"2s",begin:"0.8s",repeatCount:"indefinite"})}),e.jsx("text",{x:"550",y:"65",textAnchor:"middle",fill:"#fef08a",fontSize:"13",children:"File Storage"}),e.jsx("text",{x:"550",y:"82",textAnchor:"middle",fill:"#9ca3af",fontSize:"11",children:"/uploads/ on server"}),e.jsx("line",{x1:"180",y1:"70",x2:"228",y2:"70",stroke:"#eab308",strokeWidth:"2",markerEnd:"url(#arrUp)"}),e.jsx("line",{x1:"390",y1:"70",x2:"458",y2:"70",stroke:"#eab308",strokeWidth:"2",markerEnd:"url(#arrUp)"}),e.jsx("rect",{x:"230",y:"130",width:"160",height:"60",rx:"8",fill:"#1e293b",stroke:"#3b82f6",strokeWidth:"2"}),e.jsx("text",{x:"310",y:"155",textAnchor:"middle",fill:"#93c5fd",fontSize:"13",children:"Download Servlet"}),e.jsx("text",{x:"310",y:"172",textAnchor:"middle",fill:"#9ca3af",fontSize:"11",children:"File → OutputStream"}),e.jsx("line",{x1:"390",y1:"70",x2:"310",y2:"128",stroke:"#6b7280",strokeWidth:"1.5",strokeDasharray:"4,4"}),e.jsx("line",{x1:"550",y1:"100",x2:"400",y2:"130",stroke:"#6b7280",strokeWidth:"1.5",strokeDasharray:"4,4"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrUp",markerWidth:"8",markerHeight:"8",refX:"6",refY:"4",orient:"auto",children:e.jsx("polygon",{points:"0 0, 8 4, 0 8",fill:"#eab308"})})}),e.jsx("text",{x:"550",y:"195",textAnchor:"middle",fill:"#6b7280",fontSize:"11",children:"Client downloads"})]})}),e.jsx("p",{className:"text-center text-gray-400 text-sm mt-2",children:"Client uploads → Servlet processes → Saves file → Download servlet retrieves and sends file with proper headers"})]}),e.jsxs("section",{ref:t=>r.current[2]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-yellow-400",children:"⚙️ Enabling Multipart Support"}),e.jsxs("p",{className:"mt-3 text-gray-300",children:["Annotate your servlet with ",e.jsx("code",{children:"@MultipartConfig"})," to tell the container to parse the request as multipart/form-data. You can also specify:"]}),e.jsxs("ul",{className:"list-disc list-inside text-gray-300 mt-2 space-y-1",children:[e.jsxs("li",{children:[e.jsx("code",{children:"location"})," – directory for temporary storage (default depends on container)"]}),e.jsxs("li",{children:[e.jsx("code",{children:"maxFileSize"})," – maximum allowed file size (e.g., ",e.jsx("code",{children:"1024 * 1024 * 5"})," for 5MB)"]}),e.jsxs("li",{children:[e.jsx("code",{children:"maxRequestSize"})," – maximum size of entire form (including all parts)"]}),e.jsxs("li",{children:[e.jsx("code",{children:"fileSizeThreshold"})," – size threshold after which file is written to disk"]})]}),e.jsx("div",{className:"mt-4 p-3 bg-gray-800 rounded-lg",children:e.jsx("p",{className:"font-mono text-sm",children:'@MultipartConfig(location = "/tmp", maxFileSize = 10485760, maxRequestSize = 20971520)'})})]}),e.jsxs("section",{className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-yellow-400",children:"📝 HTML Form for File Upload"}),e.jsxs("p",{className:"mt-3 text-gray-300",children:["The form must have ",e.jsx("code",{children:'method="POST"'})," and ",e.jsx("code",{children:'enctype="multipart/form-data"'}),"."]}),e.jsx(n,{fileModule:y,title:"upload.html – Upload Form",highlightLines:[6,7]})]}),e.jsxs("section",{ref:t=>r.current[3]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-yellow-400",children:"📤 File Upload Servlet"}),e.jsxs("p",{className:"mt-3 text-gray-300",children:["In the servlet, call ",e.jsx("code",{children:'request.getPart("fileInputName")'})," to obtain the ",e.jsx("code",{children:"Part"})," object. Use its methods: ",e.jsx("code",{children:"getSubmittedFileName()"}),", ",e.jsx("code",{children:"getSize()"}),", ",e.jsx("code",{children:"write(String fileName)"}),", and ",e.jsx("code",{children:"getInputStream()"}),"."]}),e.jsx("div",{className:"mt-5",children:e.jsx(n,{fileModule:g,title:"FileUploadServlet.java – Basic Upload",highlightLines:[20,24,25,29,30]})}),e.jsx("div",{className:"mt-4 p-3 bg-yellow-950/30 border-l-4 border-yellow-500 rounded",children:e.jsxs("p",{className:"text-sm text-gray-200",children:["💡 ",e.jsx("strong",{children:"Important:"})," ",e.jsx("code",{children:"Part.write()"})," is the easiest way to save, but ensure the directory exists. Also sanitize the filename – never trust user input!"]})})]}),e.jsxs("section",{ref:t=>r.current[4]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-yellow-400",children:"📎 Handling Multiple File Uploads"}),e.jsxs("p",{className:"mt-3 text-gray-300",children:["For multiple files (HTML5 ",e.jsx("code",{children:"multiple"})," attribute or multiple inputs), iterate over ",e.jsx("code",{children:"request.getParts()"})," and filter by content type or name."]}),e.jsx(n,{fileModule:v,title:"MultiPartServlet.java – Multiple Files",highlightLines:[18,19,20,21,28]})]}),e.jsxs("section",{ref:t=>r.current[5]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-yellow-400",children:"📥 File Download Servlet"}),e.jsxs("p",{className:"mt-3 text-gray-300",children:["Download is not handled by Part API – you manually read the file from disk and write it to ",e.jsx("code",{children:"response.getOutputStream()"}),". Set correct headers: ",e.jsx("code",{children:"Content-Disposition"})," (attachment/inline) and ",e.jsx("code",{children:"Content-Type"}),"."]}),e.jsx("div",{className:"mt-5",children:e.jsx(n,{fileModule:f,title:"FileDownloadServlet.java – Secure Download",highlightLines:[18,19,20,21,24,28,31]})}),e.jsx("div",{className:"mt-4 p-3 bg-blue-950/30 border-l-4 border-blue-500 rounded",children:e.jsxs("p",{className:"text-sm text-gray-200",children:["💡 ",e.jsx("strong",{children:"Security note:"})," Never accept user input to specify file path directly. Validate against a whitelist or use a mapping (e.g., file ID stored in database)."]})})]}),e.jsxs("section",{className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-yellow-400",children:"📋 Listing Uploaded Files"}),e.jsx("p",{className:"mt-3 text-gray-300",children:"To provide a download interface, list files from the upload directory or database."}),e.jsx(n,{fileModule:j,title:"FileListServlet.java – Generate Download Links",highlightLines:[12,13,14,16,19]})]}),e.jsxs("section",{ref:t=>r.current[6]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-yellow-400",children:"⚠️ Common Pitfalls (Beginners)"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-300 mt-3",children:[e.jsxs("li",{children:[e.jsxs("strong",{children:["Missing ",e.jsx("code",{children:"@MultipartConfig"}),":"]})," Without this annotation, ",e.jsx("code",{children:"getPart()"})," throws an exception."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Forgetting ",e.jsx("code",{children:'enctype="multipart/form-data"'})," in HTML:"]})," Received as regular form fields, not parts."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Not checking ",e.jsx("code",{children:"Part"})," size:"]})," A file part could be empty if no file selected – call ",e.jsx("code",{children:"getSize() > 0"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Hardcoding file paths:"})," Use relative paths or external configuration. Avoid absolute paths that may not exist on all servers."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Directory not writable:"})," Ensure the target folder exists and the servlet container has write permissions."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"No filename validation:"})," Users can upload malicious filenames (e.g., ",e.jsx("code",{children:"../../../config.xml"}),"). Sanitize or generate unique names."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not closing streams:"})," Even with ",e.jsx("code",{children:"Part.write()"}),", you may need to close ",e.jsx("code",{children:"getInputStream()"})," if used manually."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Download servlet causing memory issues:"})," For large files, read in chunks (buffer) instead of loading entire file into memory."]})]})]}),e.jsxs("section",{ref:t=>r.current[7]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-yellow-400",children:"✅ Best Practices (Industry)"}),e.jsxs("ul",{className:"list-decimal list-inside space-y-2 text-gray-300 mt-3",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Always validate file size and type:"})," Check content type via ",e.jsx("code",{children:"Part.getContentType()"})," and limit extensions."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Generate unique file names:"})," Use UUID or timestamp + user ID to avoid collisions and path traversal."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Store metadata in a database:"})," Keep original filename, upload time, user, and server path for efficient management."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Upload to a dedicated directory outside the webapp:"})," Prevents direct access to uploaded files. Use a symbolic link or configure a separate servlet to serve them."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Set reasonable timeouts and size limits"})," – protect against denial‑of‑service via large uploads."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Use ",e.jsx("code",{children:"Part.write()"})," with caution:"]})," It saves to the location specified in ",e.jsx("code",{children:"@MultipartConfig"}),". Ensure that location is not web‑accessible."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Download with proper content type:"})," Use ",e.jsx("code",{children:"Files.probeContentType()"})," or a mapping based on extension to set correct MIME type."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Implement access control:"})," Only allow file download if the user owns the file or has permission."]})]})]}),e.jsxs("section",{ref:t=>r.current[8]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-yellow-400",children:"📋 Mini Checklist"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3 mt-4",children:["✅ Add @MultipartConfig to Servlet","✅ HTML form with POST and enctype=multipart/form-data","✅ Retrieve Part via request.getPart(name)","✅ Validate file size, type, and filename","✅ Save file using part.write() or InputStream copy","✅ Handle empty parts (no file selected)","✅ Create upload directory if not exists","✅ Use unique filenames to avoid collisions","✅ Download: set Content-Disposition header","✅ Stream file in chunks to avoid memory issues","✅ Protect against path traversal (download)","✅ Log errors and notify user"].map((t,s)=>e.jsxs("div",{className:"flex items-center gap-2 text-gray-200 text-sm",children:[e.jsx("span",{className:"text-yellow-400",children:"✓"})," ",t]},s))})]}),e.jsxs("section",{ref:t=>r.current[9]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-yellow-500/30",children:[e.jsx("h2",{className:"text-xl font-semibold text-yellow-400",children:"🧠 Hints – Think Like a Pro"}),e.jsxs("ul",{className:"space-y-2 text-gray-300 italic",children:[e.jsxs("li",{children:["🔍 ",e.jsx("strong",{children:"Observe carefully:"})," When you upload a file, inspect the ",e.jsx("code",{children:"Part"})," headers – they include the original filename in ",e.jsx("code",{children:"Content-Disposition"}),"."]}),e.jsxs("li",{children:["⚙️ ",e.jsx("strong",{children:"Try changing:"})," Omit ",e.jsx("code",{children:"@MultipartConfig"})," and see the exception. Then add it and test with different ",e.jsx("code",{children:"maxFileSize"})," values."]}),e.jsxs("li",{children:["📂 ",e.jsx("strong",{children:"Think about:"})," Why should uploaded files never be stored inside the web application folder? (Hint: someone could guess the URL and download any file)"]}),e.jsxs("li",{children:["🧩 ",e.jsx("strong",{children:"Debug:"})," Use ",e.jsx("code",{children:"part.getInputStream()"})," to read the file content and write it manually – compare with ",e.jsx("code",{children:"part.write()"}),". Which approach gives you more control?"]})]})]}),e.jsx(o,{title:"File Upload & Download (Part API) FAQs",questions:b}),e.jsx("div",{className:"mt-8",children:e.jsx(a,{note:"The Part API is a game‑changer for students who previously used external libraries. Emphasise that the HTML form must be exactly right – one missing enctype and the upload fails. Run a live demo: build a simple profile picture uploader. Show them how to limit file types using `getContentType()` and how to rename files to avoid overwriting. For download, highlight the importance of `Content-Disposition: attachment` for forcing download vs `inline` for displaying in browser. Also discuss security: never trust user-supplied filenames, and always store files outside the web root. A fun exercise: create a shared document repository for the class."})}),e.jsx("footer",{className:"text-center text-gray-500 text-sm pt-8 border-t border-gray-800",children:"Topic 6: File Upload & Download (Part API) – Part of Servlet Mastery Series"})]})})},$=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),w=`import java.io.*;\r
import javax.servlet.*;\r
import javax.servlet.http.*;\r
import javax.servlet.annotation.*;\r
\r
@WebServlet(\r
    name = "UserServlet",\r
    urlPatterns = { "/profile", "/user/info" },\r
    loadOnStartup = 1,\r
    description = "Handles user profile requests"\r
)\r
public class UserServlet extends HttpServlet {\r
    @Override\r
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)\r
            throws ServletException, IOException {\r
        resp.setContentType("text/html");\r
        resp.getWriter().println("<h2>User Profile Page</h2>");\r
    }\r
}`,A=`import java.io.*;\r
import javax.servlet.*;\r
import javax.servlet.http.*;\r
import javax.servlet.annotation.*;\r
\r
@WebFilter(\r
    filterName = "AuthFilter",\r
    urlPatterns = { "/admin/*", "/dashboard/*" },\r
    dispatcherTypes = { DispatcherType.REQUEST, DispatcherType.FORWARD }\r
)\r
public class AuthFilter implements Filter {\r
    @Override\r
    public void doFilter(ServletRequest request, ServletResponse response,\r
                         FilterChain chain) throws IOException, ServletException {\r
        HttpServletRequest req = (HttpServletRequest) request;\r
        HttpSession session = req.getSession(false);\r
        if (session != null && session.getAttribute("user") != null) {\r
            chain.doFilter(request, response);\r
        } else {\r
            ((HttpServletResponse) response).sendRedirect(req.getContextPath() + "/login");\r
        }\r
    }\r
    @Override public void init(FilterConfig config) {}\r
    @Override public void destroy() {}\r
}`,N=`import javax.servlet.*;\r
import javax.servlet.annotation.*;\r
import javax.servlet.http.*;\r
\r
@WebListener\r
public class AppListener implements ServletContextListener, HttpSessionListener {\r
    private int activeSessions = 0;\r
\r
    @Override\r
    public void contextInitialized(ServletContextEvent sce) {\r
        System.out.println("Application started");\r
        sce.getServletContext().setAttribute("appVersion", "2.0");\r
    }\r
\r
    @Override\r
    public void contextDestroyed(ServletContextEvent sce) {\r
        System.out.println("Application shutting down");\r
    }\r
\r
    @Override\r
    public void sessionCreated(HttpSessionEvent se) {\r
        activeSessions++;\r
        se.getSession().getServletContext().setAttribute("activeSessions", activeSessions);\r
    }\r
\r
    @Override\r
    public void sessionDestroyed(HttpSessionEvent se) {\r
        activeSessions--;\r
        se.getSession().getServletContext().setAttribute("activeSessions", activeSessions);\r
    }\r
}`,q=`import java.io.*;\r
import javax.servlet.*;\r
import javax.servlet.http.*;\r
import javax.servlet.annotation.*;\r
\r
@WebServlet(\r
    urlPatterns = "/config",\r
    initParams = {\r
        @WebInitParam(name = "timeout", value = "300"),\r
        @WebInitParam(name = "theme", value = "dark")\r
    }\r
)\r
public class ConfigurableServlet extends HttpServlet {\r
    private int timeout;\r
    private String theme;\r
\r
    @Override\r
    public void init() throws ServletException {\r
        timeout = Integer.parseInt(getServletConfig().getInitParameter("timeout"));\r
        theme = getServletConfig().getInitParameter("theme");\r
    }\r
\r
    @Override\r
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)\r
            throws IOException {\r
        resp.getWriter().println("Timeout: " + timeout + ", Theme: " + theme);\r
    }\r
}`,k=`import java.io.*;\r
import javax.servlet.*;\r
import javax.servlet.http.*;\r
import javax.servlet.annotation.*;\r
\r
@WebServlet(urlPatterns = "/longtask", asyncSupported = true)\r
public class AsyncServlet extends HttpServlet {\r
    @Override\r
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)\r
            throws ServletException, IOException {\r
        AsyncContext ctx = req.startAsync();\r
        ctx.start(() -> {\r
            try {\r
                // Simulate long processing\r
                Thread.sleep(5000);\r
                resp.getWriter().println("Task completed");\r
                ctx.complete();\r
            } catch (Exception e) { e.printStackTrace(); }\r
        });\r
    }\r
}`,C=`import java.io.*;\r
import javax.servlet.*;\r
import javax.servlet.http.*;\r
import javax.servlet.annotation.*;\r
\r
@WebServlet(urlPatterns = "/longtask", asyncSupported = true)\r
public class AsyncServlet extends HttpServlet {\r
    @Override\r
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)\r
            throws ServletException, IOException {\r
        AsyncContext ctx = req.startAsync();\r
        ctx.start(() -> {\r
            try {\r
                // Simulate long processing\r
                Thread.sleep(5000);\r
                resp.getWriter().println("Task completed");\r
                ctx.complete();\r
            } catch (Exception e) { e.printStackTrace(); }\r
        });\r
    }\r
}`,L=[{question:"What is the minimum Servlet version required to use annotations like @WebServlet?",shortAnswer:"Servlet 3.0 (part of Java EE 6)",explanation:"Servlet 3.0 introduced annotations to reduce web.xml configuration.",hint:"Check your web.xml version or container support.",level:"basic",codeExample:'@WebServlet("/hello")'},{question:"How do you define multiple URL patterns for a servlet using annotations?",shortAnswer:"Use the urlPatterns attribute with an array of strings.",explanation:'Example: @WebServlet(urlPatterns = {"/user", "/account/*"})',level:"basic"},{question:"What annotation would you use to register a ServletContextListener without web.xml?",shortAnswer:"@WebListener",explanation:"The container scans for this annotation and automatically registers the listener.",level:"basic"},{question:"How can you specify init parameters for a servlet using annotations?",shortAnswer:"Use the initParams attribute of @WebServlet with an array of @WebInitParam.",level:"intermediate",codeExample:'@WebServlet(urlPatterns="/", initParams={@WebInitParam(name="p",value="v")})'},{question:"Can you use both @WebServlet and web.xml for the same servlet? What happens?",shortAnswer:"Yes, but web.xml overrides the annotation if both define the same servlet name or conflicting mappings.",explanation:"Container merges definitions; web.xml has higher precedence.",level:"advanced"}],F=()=>{const r=l.useRef([]);return l.useEffect(()=>{const t=new IntersectionObserver(s=>{s.forEach(i=>{i.isIntersecting&&(i.target.classList.add("animate-slide-up"),t.unobserve(i.target))})},{threshold:.1});return r.current.forEach(s=>{s&&t.observe(s)}),()=>t.disconnect()},[]),e.jsx("div",{className:"dark min-h-screen bg-gray-950 text-gray-100 font-sans leading-relaxed p-6 md:p-10",children:e.jsxs("div",{className:"max-w-5xl mx-auto space-y-12",children:[e.jsxs("header",{className:"text-center space-y-4 animate-slide-up",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent",children:"Servlet Annotations"}),e.jsxs("p",{className:"text-lg text-gray-300 max-w-2xl mx-auto",children:[e.jsx("code",{children:"@WebServlet"}),", ",e.jsx("code",{children:"@WebFilter"}),", ",e.jsx("code",{children:"@WebListener"})," – eliminating ",e.jsx("code",{children:"web.xml"})," for modern Servlet 3.0+ applications."]})]}),e.jsxs("section",{ref:t=>r.current[0]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10",children:[e.jsxs("h2",{className:"text-2xl font-semibold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🏷️"})," What are Servlet Annotations?"]}),e.jsxs("p",{className:"mt-3 text-gray-300",children:["Starting from Servlet 3.0 (part of Java EE 6), the specification introduced annotations to reduce (or eliminate) the need for the ",e.jsx("code",{children:"web.xml"})," deployment descriptor. Annotations provide metadata directly in the Java source, making configuration ",e.jsx("strong",{children:"co-located with the code"})," and improving developer productivity."]}),e.jsxs("p",{className:"mt-3 text-gray-300",children:["Three main annotations: ",e.jsx("code",{children:"@WebServlet"})," defines a servlet and its URL mapping(s); ",e.jsx("code",{children:"@WebFilter"})," declares a filter and its interception patterns; ",e.jsx("code",{children:"@WebListener"})," registers a listener for context, session, or request events."]}),e.jsx("div",{className:"mt-4 p-4 bg-gray-800/50 rounded-xl border-l-4 border-cyan-500",children:e.jsxs("p",{className:"text-sm italic text-gray-300",children:["📘 ",e.jsx("strong",{children:"Real‑world context:"})," Shyamnagar Public School’s new DevOps team wants to move away from complex XML. They use ",e.jsx("code",{children:'@WebServlet("/grades")'})," on ",e.jsx("code",{children:"GradeServlet"}),", ",e.jsx("code",{children:'@WebFilter("/api/*")'})," for API logging, and ",e.jsx("code",{children:"@WebListener"})," to count active sessions – all without touching ",e.jsx("code",{children:"web.xml"}),"."]})})]}),e.jsxs("section",{ref:t=>r.current[1]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-cyan-400",children:"🔍 Annotation vs XML Configuration"}),e.jsxs("div",{className:"mt-6 flex flex-wrap justify-center gap-8",children:[e.jsxs("svg",{viewBox:"0 0 300 180",className:"w-72 h-auto",children:[e.jsx("rect",{x:"10",y:"10",width:"280",height:"160",rx:"10",fill:"#1e293b",stroke:"#06b6d4",strokeWidth:"1.5"}),e.jsx("text",{x:"150",y:"35",textAnchor:"middle",fill:"#67e8f9",fontWeight:"bold",fontSize:"14",children:"✔ Annotations"}),e.jsx("text",{x:"150",y:"60",textAnchor:"middle",fill:"#cbd5e1",fontSize:"12",children:"Code + config together"}),e.jsx("text",{x:"150",y:"80",textAnchor:"middle",fill:"#9ca3af",fontSize:"11",children:'@WebServlet("/login")'}),e.jsx("text",{x:"150",y:"100",textAnchor:"middle",fill:"#9ca3af",fontSize:"11",children:"No external file needed"}),e.jsx("text",{x:"150",y:"120",textAnchor:"middle",fill:"#34d399",fontSize:"11",children:"➕ Faster development"}),e.jsx("text",{x:"150",y:"140",textAnchor:"middle",fill:"#f87171",fontSize:"11",children:"➖ Harder to override"})]}),e.jsxs("svg",{viewBox:"0 0 300 180",className:"w-72 h-auto",children:[e.jsx("rect",{x:"10",y:"10",width:"280",height:"160",rx:"10",fill:"#1e293b",stroke:"#f59e0b",strokeWidth:"1.5"}),e.jsx("text",{x:"150",y:"35",textAnchor:"middle",fill:"#fcd34d",fontWeight:"bold",fontSize:"14",children:"📄 web.xml"}),e.jsx("text",{x:"150",y:"60",textAnchor:"middle",fill:"#cbd5e1",fontSize:"12",children:"Centralised configuration"}),e.jsx("text",{x:"150",y:"80",textAnchor:"middle",fill:"#9ca3af",fontSize:"11",children:"<servlet>...</servlet>"}),e.jsx("text",{x:"150",y:"100",textAnchor:"middle",fill:"#9ca3af",fontSize:"11",children:"Changes without recompile"}),e.jsx("text",{x:"150",y:"120",textAnchor:"middle",fill:"#34d399",fontSize:"11",children:"➕ External overrides"}),e.jsx("text",{x:"150",y:"140",textAnchor:"middle",fill:"#f87171",fontSize:"11",children:"➖ Verbose, separate file"})]})]})]}),e.jsxs("section",{ref:t=>r.current[2]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-cyan-400",children:"🌐 @WebServlet"}),e.jsx("p",{className:"mt-3 text-gray-300",children:"Marks a class as a servlet and provides URL mapping(s) and initialisation parameters. Attributes include:"}),e.jsxs("ul",{className:"list-disc list-inside text-gray-300 mt-2 space-y-1",children:[e.jsxs("li",{children:[e.jsx("code",{children:"value"})," or ",e.jsx("code",{children:"urlPatterns"})," – one or more URL patterns (e.g., ",e.jsx("code",{children:'"/login"'}),", ",e.jsx("code",{children:"/admin/*"}),")."]}),e.jsxs("li",{children:[e.jsx("code",{children:"name"})," – servlet name (optional, defaults to class name)."]}),e.jsxs("li",{children:[e.jsx("code",{children:"initParams"})," – array of ",e.jsx("code",{children:"@WebInitParam"})," for servlet‑specific init parameters."]}),e.jsxs("li",{children:[e.jsx("code",{children:"loadOnStartup"})," – integer priority for eager loading (positive values)."]}),e.jsxs("li",{children:[e.jsx("code",{children:"asyncSupported"})," – boolean to enable asynchronous processing (default false)."]}),e.jsxs("li",{children:[e.jsx("code",{children:"description"})," – textual description."]})]}),e.jsx("div",{className:"mt-5",children:e.jsx(n,{fileModule:w,title:"UserServlet.java – @WebServlet Example",highlightLines:[5,6,7,8]})}),e.jsx("div",{className:"mt-5",children:e.jsx(n,{fileModule:q,title:"ConfigurableServlet.java – With Init Params",highlightLines:[5,6,7]})})]}),e.jsxs("section",{ref:t=>r.current[3]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-cyan-400",children:"🚦 @WebFilter"}),e.jsxs("p",{className:"mt-3 text-gray-300",children:["Declares a filter. Attributes mirror those of ",e.jsx("code",{children:"@WebServlet"})," but with filter‑specific ones:"]}),e.jsxs("ul",{className:"list-disc list-inside text-gray-300 mt-2 space-y-1",children:[e.jsxs("li",{children:[e.jsx("code",{children:"filterName"})," – logical name of the filter."]}),e.jsxs("li",{children:[e.jsx("code",{children:"urlPatterns"})," or ",e.jsx("code",{children:"value"})," – patterns to intercept."]}),e.jsxs("li",{children:[e.jsx("code",{children:"servletNames"})," – apply filter to specific servlet names."]}),e.jsxs("li",{children:[e.jsx("code",{children:"dispatcherTypes"})," – ",e.jsx("code",{children:"DispatcherType"})," array (REQUEST, FORWARD, INCLUDE, ERROR, ASYNC)."]}),e.jsxs("li",{children:[e.jsx("code",{children:"initParams"})," – filter init parameters."]}),e.jsxs("li",{children:[e.jsx("code",{children:"asyncSupported"})," – whether filter supports async."]})]}),e.jsx("div",{className:"mt-5",children:e.jsx(n,{fileModule:A,title:"AuthFilter.java – @WebFilter Example",highlightLines:[5,6,7]})})]}),e.jsxs("section",{ref:t=>r.current[4]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-cyan-400",children:"👂 @WebListener"}),e.jsxs("p",{className:"mt-3 text-gray-300",children:["Annotates a class that implements one or more listener interfaces (",e.jsx("code",{children:"ServletContextListener"}),", ",e.jsx("code",{children:"HttpSessionListener"}),", ",e.jsx("code",{children:"ServletRequestListener"}),", etc.). The container automatically registers it without any XML entry."]}),e.jsx("div",{className:"mt-5",children:e.jsx(n,{fileModule:N,title:"AppListener.java – @WebListener Example",highlightLines:[5,6,7,8]})}),e.jsx("div",{className:"mt-4 p-3 bg-cyan-950/30 border-l-4 border-cyan-500 rounded",children:e.jsxs("p",{className:"text-sm text-gray-200",children:["💡 ",e.jsx("strong",{children:"Tip:"})," Multiple listener interfaces can be implemented in one class – the container will register all of them automatically."]})})]}),e.jsxs("section",{className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-cyan-400",children:"📌 Annotations vs web.xml – Which to Choose?"}),e.jsxs("p",{className:"mt-3 text-gray-300",children:["Annotations are great for development and when you want self‑contained components. However, externalising configuration in ",e.jsx("code",{children:"web.xml"})," allows you to modify mappings without recompiling – useful in production environments where different deployments may need different URL patterns or init parameters."]}),e.jsxs("p",{className:"mt-3 text-gray-300",children:["You can ",e.jsx("strong",{children:"mix both"}),". If a servlet is both annotated and declared in ",e.jsx("code",{children:"web.xml"}),", the web.xml settings override the annotation. Also, you can set ",e.jsx("code",{children:'metadata-complete="true"'})," in ",e.jsx("code",{children:"web.xml"})," to ignore annotations entirely (useful for portability)."]}),e.jsx("div",{className:"mt-5",children:e.jsx(n,{fileModule:k,title:"equivalent_web.xml – Overriding Annotation",highlightLines:[2,3,4,8,9,10]})})]}),e.jsxs("section",{className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-cyan-400",children:"⚡ Async Support with Annotations"}),e.jsxs("p",{className:"mt-3 text-gray-300",children:["Use ",e.jsx("code",{children:"asyncSupported = true"})," in ",e.jsx("code",{children:"@WebServlet"})," or ",e.jsx("code",{children:"@WebFilter"})," to enable asynchronous request processing, allowing the container thread to return while the request continues in a separate thread."]}),e.jsx(n,{fileModule:C,title:"AsyncServlet.java – Async Supported",highlightLines:[5,6,13]})]}),e.jsxs("section",{ref:t=>r.current[5]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-cyan-400",children:"⚠️ Common Pitfalls (Beginners)"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-300 mt-3",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Wrong annotation retention:"})," Servlet annotations are runtime‑visible – but mixing with older Java versions? Works only on Servlet 3.0+ containers."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Forgetting ",e.jsx("code",{children:"@WebServlet"})," on class:"]})," The servlet won't be registered – you'll get 404."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Conflicting mappings:"})," If you have the same URL pattern in both annotation and ",e.jsx("code",{children:"web.xml"}),", the container may deploy twice or cause errors (depends on container)."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Using ",e.jsx("code",{children:"@WebFilter"})," without implementing ",e.jsx("code",{children:"Filter"}),":"]})," The class must implement ",e.jsx("code",{children:"javax.servlet.Filter"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming ordering:"})," Annotated filters have no guaranteed order unless you use ",e.jsx("code",{children:"web.xml"})," or ",e.jsx("code",{children:"@WebFilter"})," with ",e.jsx("code",{children:"filterName"})," and absolute ordering in XML."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Not setting ",e.jsx("code",{children:"asyncSupported"})," when using ",e.jsx("code",{children:"AsyncContext"}),":"]})," Results in ",e.jsx("code",{children:"IllegalStateException"}),"."]})]})]}),e.jsxs("section",{ref:t=>r.current[6]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-cyan-400",children:"✅ Best Practices (Industry)"}),e.jsxs("ul",{className:"list-decimal list-inside space-y-2 text-gray-300 mt-3",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Prefer annotations for new development"})," – faster, less XML boilerplate."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Use ",e.jsx("code",{children:"web.xml"})," for environment-specific overrides"]})," – e.g., different URL paths for staging vs production."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Always specify ",e.jsx("code",{children:"loadOnStartup"})," for critical servlets"]})," – ensures they are initialised early."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Group related servlets with meaningful names in ",e.jsx("code",{children:"@WebServlet(name=...)"})]})," – helps debugging and logging."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Avoid using both annotations and ",e.jsx("code",{children:"web.xml"})," for the same component"]})," unless you need overriding."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Set ",e.jsx("code",{children:"asyncSupported = true"})," only when needed"]})," – adds complexity and thread management overhead."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Use ",e.jsx("code",{children:"@WebInitParam"})," for simple configuration"]})," – but keep sensitive data out of code (use context params or JNDI)."]})]})]}),e.jsxs("section",{ref:t=>r.current[7]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-cyan-400",children:"📋 Mini Checklist"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3 mt-4",children:["✅ Add @WebServlet to servlet class with urlPatterns","✅ Add @WebFilter to filter class with appropriate patterns","✅ Add @WebListener to listener class","✅ Use @WebInitParam for init parameters","✅ Set loadOnStartup when needed","✅ Ensure container version is >= 3.0","✅ Decide between annotation and web.xml per component","✅ Test URL mappings after deployment","✅ Use asyncSupported only if implementing async","✅ Remember order of filters – use web.xml if strict ordering required"].map((t,s)=>e.jsxs("div",{className:"flex items-center gap-2 text-gray-200 text-sm",children:[e.jsx("span",{className:"text-cyan-400",children:"✓"})," ",t]},s))})]}),e.jsxs("section",{ref:t=>r.current[8]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-cyan-500/30",children:[e.jsx("h2",{className:"text-xl font-semibold text-cyan-400",children:"🧠 Hints – Think Like a Pro"}),e.jsxs("ul",{className:"space-y-2 text-gray-300 italic",children:[e.jsxs("li",{children:["🔍 ",e.jsx("strong",{children:"Observe carefully:"})," Deploy the same servlet with and without ",e.jsx("code",{children:"web.xml"})," – watch the startup logs to see registration messages."]}),e.jsxs("li",{children:["⚙️ ",e.jsx("strong",{children:"Try changing:"})," Add multiple URL patterns to ",e.jsx("code",{children:"@WebServlet"})," – e.g., ",e.jsx("code",{children:"/student/*"})," – see how the container dispatches."]}),e.jsxs("li",{children:["📂 ",e.jsx("strong",{children:"Think about:"})," Why would a large enterprise still prefer ",e.jsx("code",{children:"web.xml"})," despite annotations? (Hint: Configuration management and reusability)"]}),e.jsxs("li",{children:["🧩 ",e.jsx("strong",{children:"Debug:"})," Your ",e.jsx("code",{children:"@WebFilter"})," is not working. Check if the class is in the right package and WEB-INF/classes is correctly packaged."]})]})]}),e.jsx(o,{title:"Servlet Annotations FAQs",questions:L}),e.jsx("div",{className:"mt-8",children:e.jsx(a,{note:"Annotations are a huge leap from the verbose XML days. Show students how much boilerplate disappears: a typical web.xml with one servlet takes ~15 lines, while @WebServlet takes 1 line. But also warn them: annotations couple configuration to code, making it harder to change mappings without recompilation. In industry, many projects still use a hybrid approach: annotate servlets but keep security constraints, error pages, and environment‑specific parameters in web.xml. A great class exercise: convert a legacy web.xml to annotations and compare the two versions. Also point out that for large applications, annotations can become scattered – a well‑maintained web.xml can act as a central registry."})}),e.jsx("footer",{className:"text-center text-gray-500 text-sm pt-8 border-t border-gray-800",children:"Topic 7: Servlet Annotations (@WebServlet, @WebFilter, @WebListener) – Part of Servlet Mastery Series"})]})})},V=Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"})),E=`import javax.servlet.*;\r
import javax.servlet.annotation.*;\r
import java.sql.Connection;\r
import java.sql.DriverManager;\r
\r
@WebListener\r
public class AppStartupListener implements ServletContextListener {\r
    private Connection dbConnection;\r
\r
    @Override\r
    public void contextInitialized(ServletContextEvent sce) {\r
        System.out.println("Application starting...");\r
        // Initialize database connection\r
        try {\r
            Class.forName("com.mysql.jdbc.Driver");\r
            dbConnection = DriverManager.getConnection("jdbc:mysql://localhost/school", "user", "pass");\r
            sce.getServletContext().setAttribute("dbConnection", dbConnection);\r
        } catch (Exception e) {\r
            e.printStackTrace();\r
        }\r
        // Set app-wide attributes\r
        sce.getServletContext().setAttribute("appStartTime", System.currentTimeMillis());\r
    }\r
\r
    @Override\r
    public void contextDestroyed(ServletContextEvent sce) {\r
        System.out.println("Application shutting down...");\r
        // Clean up resources\r
        try { if (dbConnection != null) dbConnection.close(); } catch (Exception ignored) {}\r
    }\r
}`,W=`import javax.servlet.*;\r
import javax.servlet.annotation.*;\r
import javax.servlet.http.*;\r
\r
@WebListener\r
public class ActiveSessionCounter implements HttpSessionListener {\r
    private static int activeSessions = 0;\r
\r
    @Override\r
    public void sessionCreated(HttpSessionEvent se) {\r
        activeSessions++;\r
        se.getSession().getServletContext().setAttribute("activeSessions", activeSessions);\r
        System.out.println("Session created. Total active: " + activeSessions);\r
    }\r
\r
    @Override\r
    public void sessionDestroyed(HttpSessionEvent se) {\r
        activeSessions--;\r
        se.getSession().getServletContext().setAttribute("activeSessions", activeSessions);\r
        System.out.println("Session destroyed. Total active: " + activeSessions);\r
    }\r
}`,R=`import javax.servlet.*;\r
import javax.servlet.annotation.*;\r
import javax.servlet.http.*;\r
\r
@WebListener\r
public class RequestLoggingListener implements ServletRequestListener {\r
    private long startTime;\r
\r
    @Override\r
    public void requestInitialized(ServletRequestEvent sre) {\r
        startTime = System.nanoTime();\r
        HttpServletRequest req = (HttpServletRequest) sre.getServletRequest();\r
        System.out.println("Request started: " + req.getRequestURI());\r
    }\r
\r
    @Override\r
    public void requestDestroyed(ServletRequestEvent sre) {\r
        long duration = System.nanoTime() - startTime;\r
        HttpServletRequest req = (HttpServletRequest) sre.getServletRequest();\r
        System.out.println("Request finished: " + req.getRequestURI() + " in " + (duration / 1_000_000) + " ms");\r
    }\r
}`,T=`import javax.servlet.*;\r
import javax.servlet.annotation.*;\r
import javax.servlet.http.*;\r
\r
@WebListener\r
public class SessionAttributeTracker implements HttpSessionAttributeListener {\r
    @Override\r
    public void attributeAdded(HttpSessionBindingEvent event) {\r
        System.out.println("Session attribute added: " + event.getName() + " = " + event.getValue());\r
    }\r
\r
    @Override\r
    public void attributeRemoved(HttpSessionBindingEvent event) {\r
        System.out.println("Session attribute removed: " + event.getName());\r
    }\r
\r
    @Override\r
    public void attributeReplaced(HttpSessionBindingEvent event) {\r
        System.out.println("Session attribute replaced: " + event.getName() + " old value = " + event.getValue());\r
    }\r
}`,P=`import javax.servlet.*;\r
import javax.servlet.annotation.*;\r
import javax.servlet.http.*;\r
\r
@WebListener\r
public class AllInOneListener implements ServletContextListener, HttpSessionListener, ServletRequestListener {\r
    // ServletContextListener methods\r
    @Override public void contextInitialized(ServletContextEvent sce) {\r
        System.out.println("Context init (AllInOne)");\r
    }\r
    @Override public void contextDestroyed(ServletContextEvent sce) {\r
        System.out.println("Context destroyed");\r
    }\r
\r
    // HttpSessionListener methods\r
    @Override public void sessionCreated(HttpSessionEvent se) {\r
        System.out.println("Session created: " + se.getSession().getId());\r
    }\r
    @Override public void sessionDestroyed(HttpSessionEvent se) {\r
        System.out.println("Session destroyed: " + se.getSession().getId());\r
    }\r
\r
    // ServletRequestListener methods\r
    @Override public void requestInitialized(ServletRequestEvent sre) {\r
        System.out.println("Request initialized");\r
    }\r
    @Override public void requestDestroyed(ServletRequestEvent sre) {\r
        System.out.println("Request destroyed");\r
    }\r
}`,I=`<web-app xmlns="http://xmlns.jcp.org/xml/ns/javaee"\r
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\r
         xsi:schemaLocation="http://xmlns.jcp.org/xml/ns/javaee \r
         http://xmlns.jcp.org/xml/ns/javaee/web-app_4_0.xsd"\r
         version="4.0">\r
    <listener>\r
        <listener-class>com.example.AppStartupListener</listener-class>\r
    </listener>\r
    <listener>\r
        <listener-class>com.example.ActiveSessionCounter</listener-class>\r
    </listener>\r
</web-app>`,O=[{question:"What is the purpose of ServletContextListener?",shortAnswer:"To react to web application startup and shutdown events.",explanation:"contextInitialized() runs when the app is deployed; contextDestroyed() when undeployed.",hint:"Used for one-time initialisation like database connection pools.",level:"basic",codeExample:"@WebListener public class MyListener implements ServletContextListener { ... }"},{question:"How do you register a listener without web.xml?",shortAnswer:"Use the @WebListener annotation on the listener class.",explanation:"The container scans for this annotation and auto-registers the listener.",level:"basic"},{question:"Which listener interface would you implement to track active user sessions?",shortAnswer:"HttpSessionListener",explanation:"Its sessionCreated() and sessionDestroyed() methods fire when sessions are created or invalidated.",level:"basic"},{question:"Can a single class implement multiple listener interfaces?",shortAnswer:"Yes, it will be registered for all implemented listener types.",explanation:"For example, a class can implement both ServletContextListener and HttpSessionListener.",level:"intermediate"},{question:"What method is called when a request is about to be processed?",shortAnswer:"ServletRequestListener.requestInitialized()",explanation:"It fires before any servlet or filter processes the request.",level:"basic"},{question:"How can you access the ServletContext inside a ServletContextListener?",shortAnswer:"Via ServletContextEvent.getServletContext()",level:"basic",codeExample:"public void contextInitialized(ServletContextEvent sce) { ServletContext ctx = sce.getServletContext(); }"}],H=()=>{const r=l.useRef([]);return l.useEffect(()=>{const t=new IntersectionObserver(s=>{s.forEach(i=>{i.isIntersecting&&(i.target.classList.add("animate-slide-up"),t.unobserve(i.target))})},{threshold:.1});return r.current.forEach(s=>{s&&t.observe(s)}),()=>t.disconnect()},[]),e.jsx("div",{className:"dark min-h-screen bg-gray-950 text-gray-100 font-sans leading-relaxed p-6 md:p-10",children:e.jsxs("div",{className:"max-w-5xl mx-auto space-y-12",children:[e.jsxs("header",{className:"text-center space-y-4 animate-slide-up",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent",children:"Servlet Listeners"}),e.jsxs("p",{className:"text-lg text-gray-300 max-w-2xl mx-auto",children:[e.jsx("code",{children:"ServletContextListener"}),", ",e.jsx("code",{children:"HttpSessionListener"}),", ",e.jsx("code",{children:"ServletRequestListener"})," – reacting to lifecycle events in your web application."]})]}),e.jsxs("section",{ref:t=>r.current[0]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/10",children:[e.jsxs("h2",{className:"text-2xl font-semibold text-green-400 flex items-center gap-2",children:[e.jsx("span",{children:"🎧"})," What are Servlet Listeners?"]}),e.jsx("p",{className:"mt-3 text-gray-300",children:"Listeners are Java classes that listen for and react to lifecycle events in a web application: when the application starts or stops, when a session is created or destroyed, when an attribute is added to a request, session, or context, and more. They enable you to run code at specific moments without modifying existing servlets."}),e.jsxs("p",{className:"mt-3 text-gray-300",children:["Listeners are part of the Servlet API and can be registered via ",e.jsx("code",{children:"@WebListener"})," annotation or in ",e.jsx("code",{children:"web.xml"}),". They are ideal for initialisation, cleanup, monitoring, and logging."]}),e.jsx("div",{className:"mt-4 p-4 bg-gray-800/50 rounded-xl border-l-4 border-green-500",children:e.jsxs("p",{className:"text-sm italic text-gray-300",children:["📘 ",e.jsx("strong",{children:"Real‑world analogy:"})," At Barrackpore High School, the principal (listener) is notified when school starts (context init), when a student enters a classroom (session created), and when a student leaves (session destroyed). The principal can then take action – updating attendance logs, allocating resources, or cleaning up."]})})]}),e.jsxs("section",{ref:t=>r.current[1]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-green-400",children:"📡 Listener Event Flow"}),e.jsx("div",{className:"mt-6 flex justify-center",children:e.jsxs("svg",{viewBox:"0 0 750 280",className:"w-full max-w-4xl h-auto",children:[e.jsx("rect",{x:"20",y:"40",width:"160",height:"60",rx:"8",fill:"#1e293b",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"100",y:"65",textAnchor:"middle",fill:"#6ee7b7",fontSize:"13",children:"App Startup"}),e.jsx("text",{x:"100",y:"85",textAnchor:"middle",fill:"#9ca3af",fontSize:"11",children:"contextInitialized()"}),e.jsx("rect",{x:"230",y:"40",width:"160",height:"60",rx:"8",fill:"#1e293b",stroke:"#10b981",strokeWidth:"2",children:e.jsx("animate",{attributeName:"opacity",values:"0.7;1;0.7",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"310",y:"65",textAnchor:"middle",fill:"#6ee7b7",fontSize:"13",children:"Session Created"}),e.jsx("text",{x:"310",y:"85",textAnchor:"middle",fill:"#9ca3af",fontSize:"11",children:"sessionCreated()"}),e.jsx("rect",{x:"440",y:"40",width:"160",height:"60",rx:"8",fill:"#1e293b",stroke:"#10b981",strokeWidth:"2",children:e.jsx("animate",{attributeName:"opacity",values:"0.7;1;0.7",dur:"2s",begin:"0.5s",repeatCount:"indefinite"})}),e.jsx("text",{x:"520",y:"65",textAnchor:"middle",fill:"#6ee7b7",fontSize:"13",children:"Request Arrives"}),e.jsx("text",{x:"520",y:"85",textAnchor:"middle",fill:"#9ca3af",fontSize:"11",children:"requestInitialized()"}),e.jsx("rect",{x:"650",y:"40",width:"80",height:"60",rx:"8",fill:"#1e293b",stroke:"#f59e0b",strokeWidth:"2"}),e.jsx("text",{x:"690",y:"75",textAnchor:"middle",fill:"#fcd34d",fontSize:"12",children:"Servlet"}),e.jsx("line",{x1:"180",y1:"70",x2:"228",y2:"70",stroke:"#10b981",strokeWidth:"2",markerEnd:"url(#arrL)"}),e.jsx("line",{x1:"390",y1:"70",x2:"438",y2:"70",stroke:"#10b981",strokeWidth:"2",markerEnd:"url(#arrL)"}),e.jsx("line",{x1:"600",y1:"70",x2:"648",y2:"70",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrL)"}),e.jsx("rect",{x:"650",y:"160",width:"80",height:"60",rx:"8",fill:"#1e293b",stroke:"#f59e0b",strokeWidth:"2"}),e.jsx("text",{x:"690",y:"195",textAnchor:"middle",fill:"#fcd34d",fontSize:"12",children:"Servlet"}),e.jsx("rect",{x:"440",y:"160",width:"160",height:"60",rx:"8",fill:"#1e293b",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"520",y:"185",textAnchor:"middle",fill:"#6ee7b7",fontSize:"13",children:"Request Destroyed"}),e.jsx("text",{x:"520",y:"205",textAnchor:"middle",fill:"#9ca3af",fontSize:"11",children:"requestDestroyed()"}),e.jsx("rect",{x:"230",y:"160",width:"160",height:"60",rx:"8",fill:"#1e293b",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"310",y:"185",textAnchor:"middle",fill:"#6ee7b7",fontSize:"13",children:"Session Destroyed"}),e.jsx("text",{x:"310",y:"205",textAnchor:"middle",fill:"#9ca3af",fontSize:"11",children:"sessionDestroyed()"}),e.jsx("rect",{x:"20",y:"160",width:"160",height:"60",rx:"8",fill:"#1e293b",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"100",y:"185",textAnchor:"middle",fill:"#6ee7b7",fontSize:"13",children:"App Shutdown"}),e.jsx("text",{x:"100",y:"205",textAnchor:"middle",fill:"#9ca3af",fontSize:"11",children:"contextDestroyed()"}),e.jsx("line",{x1:"520",y1:"70",x2:"520",y2:"158",stroke:"#6b7280",strokeWidth:"1.5",strokeDasharray:"4,4"}),e.jsx("line",{x1:"690",y1:"100",x2:"690",y2:"158",stroke:"#6b7280",strokeWidth:"1.5",strokeDasharray:"4,4"}),e.jsx("line",{x1:"520",y1:"220",x2:"310",y2:"220",stroke:"#10b981",strokeWidth:"2",markerEnd:"url(#arrL)"}),e.jsx("line",{x1:"310",y1:"220",x2:"100",y2:"220",stroke:"#10b981",strokeWidth:"2",markerEnd:"url(#arrL)"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrL",markerWidth:"8",markerHeight:"8",refX:"6",refY:"4",orient:"auto",children:e.jsx("polygon",{points:"0 0, 8 4, 0 8",fill:"#10b981"})})}),e.jsx("text",{x:"370",y:"140",textAnchor:"middle",fill:"#9ca3af",fontSize:"11",children:"Request processing timeline"})]})}),e.jsx("p",{className:"text-center text-gray-400 text-sm mt-2",children:"Listeners react to lifecycle events: context (app), session, request, and attribute changes."})]}),e.jsxs("section",{ref:t=>r.current[2]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-green-400",children:"🌍 ServletContextListener"}),e.jsx("p",{className:"mt-3 text-gray-300",children:"Most commonly used listener. Fires when the web application is deployed (started) and when it is undeployed (stopped). Perfect for one‑time initialisation and cleanup."}),e.jsxs("ul",{className:"list-disc list-inside text-gray-300 mt-2 space-y-1",children:[e.jsxs("li",{children:[e.jsx("code",{children:"contextInitialized(ServletContextEvent sce)"})," – called when app starts."]}),e.jsxs("li",{children:[e.jsx("code",{children:"contextDestroyed(ServletContextEvent sce)"})," – called when app shuts down."]})]}),e.jsx("div",{className:"mt-5",children:e.jsx(n,{fileModule:E,title:"AppStartupListener.java – Database Initialisation",highlightLines:[8,9,10,16,17]})}),e.jsx("div",{className:"mt-4 p-3 bg-green-950/30 border-l-4 border-green-500 rounded",children:e.jsxs("p",{className:"text-sm text-gray-200",children:["💡 ",e.jsx("strong",{children:"Tip:"})," Use ",e.jsx("code",{children:"ServletContextEvent.getServletContext()"})," to store attributes that should be available to all servlets (e.g., a database connection pool)."]})})]}),e.jsxs("section",{ref:t=>r.current[3]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-green-400",children:"👥 HttpSessionListener"}),e.jsx("p",{className:"mt-3 text-gray-300",children:"Tracks session creation and destruction. Useful for counting active users, logging login/logout events, or releasing session‑specific resources."}),e.jsxs("ul",{className:"list-disc list-inside text-gray-300 mt-2 space-y-1",children:[e.jsxs("li",{children:[e.jsx("code",{children:"sessionCreated(HttpSessionEvent se)"})," – new session created."]}),e.jsxs("li",{children:[e.jsx("code",{children:"sessionDestroyed(HttpSessionEvent se)"})," – session invalidated or timed out."]})]}),e.jsx("div",{className:"mt-5",children:e.jsx(n,{fileModule:W,title:"ActiveSessionCounter.java – Count Online Users",highlightLines:[10,11,12,15,16,17]})})]}),e.jsxs("section",{ref:t=>r.current[4]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-green-400",children:"📨 ServletRequestListener"}),e.jsx("p",{className:"mt-3 text-gray-300",children:"Intercepts every request coming into the web application. Ideal for request logging, performance monitoring, or setting up request‑scoped resources."}),e.jsxs("ul",{className:"list-disc list-inside text-gray-300 mt-2 space-y-1",children:[e.jsxs("li",{children:[e.jsx("code",{children:"requestInitialized(ServletRequestEvent sre)"})," – before request is processed."]}),e.jsxs("li",{children:[e.jsx("code",{children:"requestDestroyed(ServletRequestEvent sre)"})," – after response is sent."]})]}),e.jsx("div",{className:"mt-5",children:e.jsx(n,{fileModule:R,title:"RequestLoggingListener.java – Log Request Timing",highlightLines:[8,9,10,15]})})]}),e.jsxs("section",{className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-green-400",children:"🏷️ Attribute Listeners"}),e.jsxs("p",{className:"mt-3 text-gray-300",children:["Listen for changes to attributes in three scopes: ",e.jsx("strong",{children:"context"})," (",e.jsx("code",{children:"ServletContextAttributeListener"}),"), ",e.jsx("strong",{children:"session"})," (",e.jsx("code",{children:"HttpSessionAttributeListener"}),"), and ",e.jsx("strong",{children:"request"})," (",e.jsx("code",{children:"ServletRequestAttributeListener"}),")."]}),e.jsxs("p",{children:["Each provides three methods: ",e.jsx("code",{children:"attributeAdded()"}),", ",e.jsx("code",{children:"attributeRemoved()"}),", ",e.jsx("code",{children:"attributeReplaced()"}),"."]}),e.jsx("div",{className:"mt-5",children:e.jsx(n,{fileModule:T,title:"SessionAttributeTracker.java – Monitor Session Changes",highlightLines:[8,9,14,19]})})]}),e.jsxs("section",{ref:t=>r.current[5]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-green-400",children:"🔧 Registering Listeners"}),e.jsxs("p",{className:"mt-3 text-gray-300",children:["Two ways: use ",e.jsx("code",{children:"@WebListener"})," annotation (Servlet 3.0+) or declare in ",e.jsx("code",{children:"web.xml"}),". Both are equivalent; annotation is simpler for most cases."]}),e.jsxs("div",{className:"mt-4 space-y-4",children:[e.jsxs("div",{children:[e.jsx("p",{className:"font-mono text-green-400",children:"// Annotated"}),e.jsx("p",{className:"text-gray-300",children:e.jsx("code",{children:"@WebListener public class MyListener implements ServletContextListener { ... }"})})]}),e.jsxs("div",{children:[e.jsx("p",{className:"font-mono text-green-400",children:"// web.xml"}),e.jsx(n,{fileModule:I,title:"web.xml Listener Configuration",highlightLines:[3,4,5]})]})]})]}),e.jsxs("section",{className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-green-400",children:"🎭 Multiple Listeners in One Class"}),e.jsx("p",{className:"mt-3 text-gray-300",children:"A single class can implement several listener interfaces. The container will register it for all event types."}),e.jsx(n,{fileModule:P,title:"AllInOneListener.java – Multiple Interfaces",highlightLines:[5,34,39,44]})]}),e.jsxs("section",{ref:t=>r.current[6]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-green-400",children:"⚠️ Common Pitfalls (Beginners)"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-300 mt-3",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting to register the listener"})," – either missing ",e.jsx("code",{children:"@WebListener"})," or web.xml entry."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Doing heavy work in listeners"})," – especially ",e.jsx("code",{children:"requestInitialized()"})," or ",e.jsx("code",{children:"sessionCreated()"})," – can slow down startup or each request."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming order of listeners"})," – listeners of the same type may be called in arbitrary order unless you use web.xml ordering."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Throwing exceptions in listeners"})," – uncaught exceptions can prevent application startup (for context listener) or break request processing."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using HttpSessionListener but storing reference to session attributes:"})," Be careful with memory leaks – avoid storing session objects in static collections."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Not handling ",e.jsx("code",{children:"sessionDestroyed"})," for cleanup:"]})," If you allocate resources per session, you must release them here."]})]})]}),e.jsxs("section",{ref:t=>r.current[7]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-green-400",children:"✅ Best Practices (Industry)"}),e.jsxs("ul",{className:"list-decimal list-inside space-y-2 text-gray-300 mt-3",children:[e.jsxs("li",{children:[e.jsxs("strong",{children:["Use ",e.jsx("code",{children:"ServletContextListener"})," for startup tasks"]})," – loading configuration, initialising database pools, starting background threads."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Always release resources in ",e.jsx("code",{children:"contextDestroyed()"})]})," – close DB pools, stop threads, etc."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Keep listener execution fast and exception‑free"})," – wrap in try‑catch and log errors."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Monitor active sessions with ",e.jsx("code",{children:"HttpSessionListener"})]})," – provide real‑time user count via a context attribute."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Use ",e.jsx("code",{children:"ServletRequestListener"})," for request‑scoped logging and performance metrics"]})," – record start/end times."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Avoid storing session references in static maps"})," – can cause memory leaks if sessions are not removed properly."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Prefer ",e.jsx("code",{children:"@WebListener"})," for simplicity"]})," – but use web.xml if you need explicit ordering or conditional registration."]})]})]}),e.jsxs("section",{ref:t=>r.current[8]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-green-400",children:"📋 Mini Checklist"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3 mt-4",children:["✅ Class implements correct listener interface","✅ Add @WebListener or define in web.xml","✅ Implement all required methods (even if empty)","✅ Use ServletContextEvent to access context","✅ Store application‑wide data in context init","✅ Clean up resources in destroy methods","✅ Track session counts with HttpSessionListener","✅ Avoid long operations in request listener","✅ Handle exceptions to prevent container failure","✅ Test listener order if multiple listeners"].map((t,s)=>e.jsxs("div",{className:"flex items-center gap-2 text-gray-200 text-sm",children:[e.jsx("span",{className:"text-green-400",children:"✓"})," ",t]},s))})]}),e.jsxs("section",{ref:t=>r.current[9]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-green-500/30",children:[e.jsx("h2",{className:"text-xl font-semibold text-green-400",children:"🧠 Hints – Think Like a Pro"}),e.jsxs("ul",{className:"space-y-2 text-gray-300 italic",children:[e.jsxs("li",{children:["🔍 ",e.jsx("strong",{children:"Observe carefully:"})," Deploy a simple app with a ",e.jsx("code",{children:"ServletContextListener"})," that prints a message. See when it appears in logs – at deployment, not on first request."]}),e.jsxs("li",{children:["⚙️ ",e.jsx("strong",{children:"Try changing:"})," Add a ",e.jsx("code",{children:"HttpSessionListener"})," and implement a logout button that calls ",e.jsx("code",{children:"session.invalidate()"})," – watch the listener fire."]}),e.jsxs("li",{children:["📂 ",e.jsx("strong",{children:"Think about:"})," Why is ",e.jsx("code",{children:"ServletRequestListener"})," a better place for request logging than a Filter? (Hint: filters can be bypassed, listeners are always called)."]}),e.jsxs("li",{children:["🧩 ",e.jsx("strong",{children:"Debug:"})," Your ",e.jsx("code",{children:"sessionDestroyed"})," never fires – check if session timeout is set correctly and that you are actually invalidating sessions."]})]})]}),e.jsx(o,{title:"Servlet Listeners FAQs",questions:O}),e.jsx("div",{className:"mt-8",children:e.jsx(a,{note:"Listeners are often overlooked but extremely useful. Emphasise that they are the entry point for any initialisation (e.g., loading a configuration file, setting up database connections). In the classroom, show a step-by-step: create a listener that sets an application start timestamp in context. Then create another listener counting online users. Combine them to show how listeners communicate via context attributes. Also note that listeners are not affected by <code>web.xml</code> `metadata-complete` unless that flag ignores annotations – so be careful. A great advanced exercise: use <code>ServletContextListener</code> to start a background scheduler (e.g., Quartz) and shut it down properly."})}),e.jsx("footer",{className:"text-center text-gray-500 text-sm pt-8 border-t border-gray-800",children:"Topic 8: Listeners (ServletContextListener, HttpSessionListener, etc.) – Part of Servlet Mastery Series"})]})})},K=Object.freeze(Object.defineProperty({__proto__:null,default:H},Symbol.toStringTag,{value:"Module"})),U=`import java.io.*;\r
import javax.servlet.*;\r
import javax.servlet.annotation.*;\r
import javax.servlet.http.*;\r
import java.util.concurrent.*;\r
\r
@WebServlet(urlPatterns = "/async", asyncSupported = true)\r
public class AsyncServlet extends HttpServlet {\r
    private ExecutorService executor = Executors.newCachedThreadPool();\r
\r
    @Override\r
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)\r
            throws ServletException, IOException {\r
        // Start asynchronous context\r
        AsyncContext asyncCtx = req.startAsync();\r
        // Set timeout (optional)\r
        asyncCtx.setTimeout(10000); // 10 seconds\r
\r
        // Submit long-running task to executor\r
        executor.submit(() -> {\r
            try {\r
                // Simulate long processing\r
                Thread.sleep(3000);\r
                String result = "Async task completed!";\r
                // Get response writer\r
                PrintWriter out = asyncCtx.getResponse().getWriter();\r
                out.println("<h2>" + result + "</h2>");\r
                // Complete the async processing\r
                asyncCtx.complete();\r
            } catch (Exception e) {\r
                e.printStackTrace();\r
                asyncCtx.complete();\r
            }\r
        });\r
    }\r
\r
    @Override\r
    public void destroy() {\r
        executor.shutdown();\r
    }\r
}`,M=`import javax.servlet.*;\r
import javax.servlet.annotation.*;\r
\r
@WebListener\r
public class CustomAsyncListener implements AsyncListener {\r
    @Override\r
    public void onStartAsync(AsyncEvent event) throws IOException {\r
        System.out.println("Async started: " + event.getAsyncContext().getRequest().getRequestURI());\r
    }\r
\r
    @Override\r
    public void onComplete(AsyncEvent event) throws IOException {\r
        System.out.println("Async completed");\r
    }\r
\r
    @Override\r
    public void onTimeout(AsyncEvent event) throws IOException {\r
        System.out.println("Async timeout! Sending error response.");\r
        event.getAsyncContext().getResponse().sendError(HttpServletResponse.SC_GATEWAY_TIMEOUT);\r
        event.getAsyncContext().complete();\r
    }\r
\r
    @Override\r
    public void onError(AsyncEvent event) throws IOException {\r
        System.out.println("Async error: " + event.getThrowable().getMessage());\r
        event.getAsyncContext().getResponse().sendError(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);\r
        event.getAsyncContext().complete();\r
    }\r
}`,z=`import java.io.*;\r
import javax.servlet.*;\r
import javax.servlet.annotation.*;\r
import javax.servlet.http.*;\r
import java.util.concurrent.*;\r
\r
@WebServlet(urlPatterns = "/longtask", asyncSupported = true)\r
public class LongRunningTask extends HttpServlet {\r
    private static final int THREAD_POOL_SIZE = 10;\r
    private ExecutorService executor = Executors.newFixedThreadPool(THREAD_POOL_SIZE);\r
\r
    @Override\r
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)\r
            throws ServletException, IOException {\r
        AsyncContext asyncCtx = req.startAsync();\r
        asyncCtx.setTimeout(30000); // 30 seconds\r
\r
        executor.submit(() -> {\r
            try {\r
                // Simulate heavy task: database export, file processing, etc.\r
                for (int i = 0; i < 10; i++) {\r
                    System.out.println("Processing step " + i);\r
                    Thread.sleep(1000);\r
                }\r
                PrintWriter out = asyncCtx.getResponse().getWriter();\r
                out.println("Heavy task finished successfully!");\r
                asyncCtx.complete();\r
            } catch (Exception e) {\r
                e.printStackTrace();\r
                asyncCtx.complete();\r
            }\r
        });\r
    }\r
\r
    @Override\r
    public void destroy() {\r
        executor.shutdownNow();\r
    }\r
}`,D=`import java.io.*;\r
import javax.servlet.*;\r
import javax.servlet.annotation.*;\r
import javax.servlet.http.*;\r
\r
@WebServlet(urlPatterns = "/timeout", asyncSupported = true)\r
public class AsyncTimeoutServlet extends HttpServlet {\r
    @Override\r
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)\r
            throws ServletException, IOException {\r
        AsyncContext asyncCtx = req.startAsync();\r
        // Set very short timeout to demonstrate timeout handling\r
        asyncCtx.setTimeout(2000); // 2 seconds\r
\r
        // Add a listener to handle timeout gracefully\r
        asyncCtx.addListener(new AsyncListener() {\r
            @Override\r
            public void onTimeout(AsyncEvent event) throws IOException {\r
                System.out.println("Timeout triggered!");\r
                event.getAsyncContext().getResponse().setContentType("text/html");\r
                event.getAsyncContext().getResponse().getWriter().println("<h2>Request timed out</h2>");\r
                event.getAsyncContext().complete();\r
            }\r
            @Override public void onStartAsync(AsyncEvent event) {}\r
            @Override public void onComplete(AsyncEvent event) {}\r
            @Override public void onError(AsyncEvent event) {}\r
        });\r
\r
        // Simulate a long task that will exceed timeout\r
        asyncCtx.start(() -> {\r
            try {\r
                Thread.sleep(5000); // longer than timeout\r
            } catch (InterruptedException e) {}\r
        });\r
    }\r
}`,_=`<web-app xmlns="http://xmlns.jcp.org/xml/ns/javaee"\r
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\r
         xsi:schemaLocation="http://xmlns.jcp.org/xml/ns/javaee \r
         http://xmlns.jcp.org/xml/ns/javaee/web-app_4_0.xsd"\r
         version="4.0">\r
\r
    <servlet>\r
        <servlet-name>AsyncServlet</servlet-name>\r
        <servlet-class>com.example.AsyncServlet</servlet-class>\r
        <async-supported>true</async-supported>\r
    </servlet>\r
    <servlet-mapping>\r
        <servlet-name>AsyncServlet</servlet-name>\r
        <url-pattern>/async</url-pattern>\r
    </servlet-mapping>\r
\r
    <filter>\r
        <filter-name>AsyncFilter</filter-name>\r
        <filter-class>com.example.AsyncFilter</filter-class>\r
        <async-supported>true</async-supported>\r
    </filter>\r
    <filter-mapping>\r
        <filter-name>AsyncFilter</filter-name>\r
        <url-pattern>/*</url-pattern>\r
        <dispatcher>REQUEST</dispatcher>\r
        <dispatcher>ASYNC</dispatcher>\r
    </filter-mapping>\r
</web-app>`,B=[{question:"What is the main purpose of asynchronous servlets?",shortAnswer:"To free container threads while long-running operations execute in separate threads, improving scalability.",explanation:"Async servlets release the original request thread, allowing it to handle other requests.",hint:"Think of a restaurant waiter taking orders and then a chef cooking – the waiter is free to take more orders.",level:"basic",codeExample:"@WebServlet(asyncSupported=true) ... AsyncContext ctx = request.startAsync();"},{question:"Which annotation attribute enables asynchronous support in a servlet?",shortAnswer:"asyncSupported = true in @WebServlet.",explanation:"If not set, calling startAsync() throws IllegalStateException.",level:"basic"},{question:"What method on HttpServletRequest starts asynchronous processing?",shortAnswer:"startAsync()",explanation:"It returns an AsyncContext object that controls the async operation.",level:"basic"},{question:"What happens if you don't call complete() on AsyncContext?",shortAnswer:"The response remains open until timeout, then container completes it with an error.",explanation:"You must explicitly complete to send the response.",level:"intermediate"},{question:"How do you set a timeout for an asynchronous request?",shortAnswer:"asyncContext.setTimeout(milliseconds);",explanation:"Default timeout is container-specific (usually 30 seconds).",level:"intermediate"},{question:"What is AsyncListener and when would you use it?",shortAnswer:"An interface to receive callbacks for async events: onStartAsync, onComplete, onTimeout, onError.",explanation:"Used for logging, cleanup, or custom timeout handling.",level:"advanced"},{question:"Can you use asynchronous processing with filters?",shortAnswer:"Yes, filters must also declare asyncSupported=true and can wrap the request/response.",explanation:"Filters with async support can intercept async dispatch.",level:"intermediate"},{question:"What is the difference between AsyncContext.start() and using a separate thread directly?",shortAnswer:"start() is a convenience to run a task using a container-managed thread (not always recommended).",explanation:"Better to use an application-managed executor to control thread pool.",level:"advanced"},{question:"Why should you avoid using thread pools that grow unbounded?",shortAnswer:"They can cause resource exhaustion and degrade performance.",explanation:"Use a fixed thread pool or bounded queue.",level:"intermediate"},{question:"Can you forward or include after calling startAsync()?",shortAnswer:"Yes, using AsyncContext.dispatch() instead of RequestDispatcher.",explanation:"dispatch() allows forwarding to another resource in async mode.",level:"advanced"},{question:"What happens to the response if you write to it before calling complete()?",shortAnswer:"It's buffered and sent when complete() is called, but you can also write incrementally.",explanation:"Premature flushing may commit the response prematurely.",level:"intermediate"},{question:"Is asynchronous processing suitable for CPU-bound tasks?",shortAnswer:"Not really; it won't improve throughput and may add overhead.",explanation:"Async is best for I/O-bound operations waiting on external services.",level:"intermediate"},{question:"How does async processing affect session management?",shortAnswer:"Session is still available, but be careful with concurrent access.",explanation:"Multiple async tasks accessing same session need synchronization.",level:"advanced"},{question:"Can you use async servlets with WebSockets?",shortAnswer:"Yes, but WebSockets already provide asynchronous messaging; servlet async is more for HTTP long-polling.",explanation:"They can be complementary in some architectures.",level:"advanced"},{question:"What is the default timeout for an AsyncContext?",shortAnswer:"Container-dependent; typical default is 30 seconds.",explanation:"Set explicitly for predictable behavior.",level:"intermediate"},{question:"What is the purpose of AsyncContext.dispatch()?",shortAnswer:"To forward the request to another resource (JSP, servlet) within the same async cycle.",explanation:"The dispatched resource will see the same request/response objects.",level:"advanced"},{question:"Can multiple async tasks write to the same response?",shortAnswer:"No, only one task should call complete() and write the response.",explanation:"Concurrent writes lead to unpredictable output.",level:"advanced"},{question:"What is the difference between Servlet 3.0 and Servlet 3.1 async features?",shortAnswer:"Servlet 3.0 added basic async; 3.1 added non-blocking I/O (ReadListener/WriteListener).",explanation:"Non-blocking I/O allows reading/writing request/response data asynchronously.",level:"advanced"},{question:"How do you handle errors in an async task?",shortAnswer:"Catch exceptions and call asyncContext.complete() with error response or dispatch to error page.",explanation:"Uncaught exceptions in worker threads won't propagate to container.",level:"intermediate"},{question:"What happens if you call asyncContext.start() from within another async task?",shortAnswer:"It starts another async operation, but generally not recommended due to nesting complexity.",explanation:"You can chain async operations, but manage carefully.",level:"advanced"},{question:"How does async processing affect the number of concurrent requests a server can handle?",shortAnswer:"It dramatically increases concurrency by freeing container threads during I/O waits.",explanation:"Example: Tomcat with 200 threads can handle 2000+ concurrent slow requests.",level:"intermediate"},{question:"What is the purpose of AsyncEvent.getSuppliedRequest()?",shortAnswer:"It returns the request object originally supplied to startAsync() (may be wrapped).",explanation:"Useful if filters have wrapped the request.",level:"advanced"},{question:"Can you reuse the same AsyncContext after complete()?",shortAnswer:"No, it becomes invalid; any further calls throw IllegalStateException.",explanation:"Once complete, the async cycle ends.",level:"intermediate"},{question:"Is it possible to have asynchronous filters?",shortAnswer:"Yes, filters with asyncSupported can be called during async dispatch.",explanation:"Set <async-supported>true</async-supported> in web.xml.",level:"advanced"},{question:"What is the difference between AsyncContext.start() and submitting a task to an ExecutorService?",shortAnswer:"start() uses container's managed thread pool; ExecutorService gives you control over thread management.",explanation:"For production, prefer ExecutorService to avoid container thread pool exhaustion.",level:"advanced"},{question:"How do you pass data from the async task back to the original request?",shortAnswer:"Use request.setAttribute() before dispatch or write directly to response.",explanation:"Attributes set in async task are visible to dispatched resources.",level:"intermediate"},{question:"What happens if a filter without asyncSupported receives an async request?",shortAnswer:"The filter is bypassed during async dispatch.",explanation:"Filters must declare asyncSupported to participate in async cycles.",level:"advanced"},{question:"Can you call startAsync() inside an async task's run() method?",shortAnswer:"No, startAsync() must be called from the original container thread or initially from service().",explanation:"The request is already in async mode; starting another requires careful handling.",level:"advanced"},{question:"What is the typical use case for async servlets in modern web apps?",shortAnswer:"Long-polling, server-sent events, or handling slow external API calls.",explanation:"Modern alternatives include WebSockets and reactive frameworks.",level:"intermediate"},{question:"How do you test async servlets in unit tests?",shortAnswer:"Use mock objects (e.g., Mockito) or a lightweight container like embedded Tomcat with async support.",explanation:"Testing async requires simulating timeouts and concurrency.",level:"advanced"}],Y=()=>{const r=l.useRef([]);return l.useEffect(()=>{const t=new IntersectionObserver(s=>{s.forEach(i=>{i.isIntersecting&&(i.target.classList.add("animate-slide-up"),t.unobserve(i.target))})},{threshold:.1});return r.current.forEach(s=>{s&&t.observe(s)}),()=>t.disconnect()},[]),e.jsx("div",{className:"dark min-h-screen bg-gray-950 text-gray-100 font-sans leading-relaxed p-6 md:p-10",children:e.jsxs("div",{className:"max-w-5xl mx-auto space-y-12",children:[e.jsxs("header",{className:"text-center space-y-4 animate-slide-up",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-red-400 to-pink-500 bg-clip-text text-transparent",children:"Asynchronous Servlets"}),e.jsx("p",{className:"text-lg text-gray-300 max-w-2xl mx-auto",children:"Handling long‑running requests without blocking container threads – scalable and non‑blocking I/O with Servlet 3.0+ asynchronous processing."})]}),e.jsxs("section",{ref:t=>r.current[0]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/10",children:[e.jsxs("h2",{className:"text-2xl font-semibold text-red-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚡"})," What are Asynchronous Servlets?"]}),e.jsxs("p",{className:"mt-3 text-gray-300",children:["Traditional servlets use one thread per request. If a request involves a long operation (e.g., database query, web service call, file processing), the container thread remains occupied, leading to poor scalability. ",e.jsx("strong",{children:"Asynchronous servlets"})," allow you to release the container thread while the operation continues in a separate thread, then resume the response later."]}),e.jsx("p",{className:"mt-3 text-gray-300",children:"Introduced in Servlet 3.0 (and enhanced in 3.1 with non‑blocking I/O), this feature is essential for applications with many concurrent long‑polling, chat, or data‑processing requests."}),e.jsx("div",{className:"mt-4 p-4 bg-gray-800/50 rounded-xl border-l-4 border-red-500",children:e.jsxs("p",{className:"text-sm italic text-gray-300",children:["📘 ",e.jsx("strong",{children:"Real‑world analogy:"})," In Barrackpore High School, a teacher (container thread) takes a student's assignment (request). Instead of sitting idle while the assignment is graded (long task), the teacher starts a teaching assistant (worker thread) and immediately helps the next student. When the assistant finishes, the teacher returns the graded work to the first student."]})})]}),e.jsxs("section",{ref:t=>r.current[1]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-red-400",children:"🔄 Synchronous vs Asynchronous Processing"}),e.jsxs("div",{className:"mt-6 flex flex-wrap justify-center gap-8",children:[e.jsxs("svg",{viewBox:"0 0 320 200",className:"w-80 h-auto",children:[e.jsx("rect",{x:"20",y:"20",width:"280",height:"160",rx:"10",fill:"#1e293b",stroke:"#ef4444",strokeWidth:"1.5"}),e.jsx("text",{x:"160",y:"45",textAnchor:"middle",fill:"#fca5a5",fontWeight:"bold",fontSize:"14",children:"❌ Synchronous"}),e.jsx("rect",{x:"40",y:"60",width:"80",height:"30",rx:"5",fill:"#2d3748",stroke:"#f87171"}),e.jsx("text",{x:"80",y:"80",textAnchor:"middle",fill:"#fca5a5",fontSize:"11",children:"Request A"}),e.jsx("rect",{x:"40",y:"100",width:"80",height:"30",rx:"5",fill:"#2d3748",stroke:"#f87171"}),e.jsx("text",{x:"80",y:"120",textAnchor:"middle",fill:"#fca5a5",fontSize:"11",children:"Request B"}),e.jsx("text",{x:"160",y:"80",textAnchor:"middle",fill:"#9ca3af",fontSize:"11",children:"Container Thread"}),e.jsx("text",{x:"160",y:"110",textAnchor:"middle",fill:"#9ca3af",fontSize:"11",children:"(Blocked)"}),e.jsx("text",{x:"240",y:"80",textAnchor:"middle",fill:"#9ca3af",fontSize:"11",children:"Long task →"}),e.jsx("text",{x:"160",y:"150",textAnchor:"middle",fill:"#f87171",fontSize:"10",children:"Thread wasted while waiting"})]}),e.jsxs("svg",{viewBox:"0 0 320 200",className:"w-80 h-auto",children:[e.jsx("rect",{x:"10",y:"10",width:"300",height:"180",rx:"10",fill:"#1e293b",stroke:"#10b981",strokeWidth:"1.5"}),e.jsx("text",{x:"160",y:"35",textAnchor:"middle",fill:"#6ee7b7",fontWeight:"bold",fontSize:"14",children:"✅ Asynchronous"}),e.jsx("rect",{x:"30",y:"50",width:"80",height:"25",rx:"5",fill:"#2d3748",stroke:"#34d399"}),e.jsx("text",{x:"70",y:"67",textAnchor:"middle",fill:"#6ee7b7",fontSize:"10",children:"Request A"}),e.jsx("rect",{x:"30",y:"80",width:"80",height:"25",rx:"5",fill:"#2d3748",stroke:"#34d399"}),e.jsx("text",{x:"70",y:"97",textAnchor:"middle",fill:"#6ee7b7",fontSize:"10",children:"Request B"}),e.jsx("rect",{x:"30",y:"110",width:"80",height:"25",rx:"5",fill:"#2d3748",stroke:"#34d399"}),e.jsx("text",{x:"70",y:"127",textAnchor:"middle",fill:"#6ee7b7",fontSize:"10",children:"Request C"}),e.jsx("text",{x:"160",y:"70",textAnchor:"middle",fill:"#9ca3af",fontSize:"11",children:"Container Thread"}),e.jsx("text",{x:"160",y:"100",textAnchor:"middle",fill:"#34d399",fontSize:"11",children:"Released early"}),e.jsx("text",{x:"250",y:"70",textAnchor:"middle",fill:"#fcd34d",fontSize:"10",children:"Worker Pool"}),e.jsx("rect",{x:"220",y:"85",width:"70",height:"20",rx:"4",fill:"#2d3748",stroke:"#fcd34d"}),e.jsx("text",{x:"255",y:"100",textAnchor:"middle",fill:"#fef08a",fontSize:"9",children:"Async task"}),e.jsx("text",{x:"160",y:"150",textAnchor:"middle",fill:"#34d399",fontSize:"10",children:"More concurrent requests possible"})]})]})]}),e.jsxs("section",{ref:t=>r.current[2]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-red-400",children:"🔧 Enabling Asynchronous Support"}),e.jsxs("p",{className:"mt-3 text-gray-300",children:["Two steps: mark the servlet with ",e.jsx("code",{children:"asyncSupported = true"})," in ",e.jsx("code",{children:"@WebServlet"})," or in ",e.jsx("code",{children:"web.xml"}),". Then call ",e.jsx("code",{children:"request.startAsync()"})," to obtain an ",e.jsx("code",{children:"AsyncContext"}),"."]}),e.jsx("div",{className:"mt-5",children:e.jsx(n,{fileModule:U,title:"AsyncServlet.java – Basic Async Example",highlightLines:[5,6,12,13,14,20]})}),e.jsx("div",{className:"mt-4 p-3 bg-red-950/30 border-l-4 border-red-500 rounded",children:e.jsxs("p",{className:"text-sm text-gray-200",children:["💡 ",e.jsx("strong",{children:"Important:"})," The servlet's ",e.jsx("code",{children:"service()"})," method must exit after starting async. Do ",e.jsx("strong",{children:"not"})," write to response before calling ",e.jsx("code",{children:"asyncContext.complete()"}),"."]})})]}),e.jsxs("section",{className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-red-400",children:"📦 AsyncContext – The Core Object"}),e.jsxs("ul",{className:"list-disc list-inside text-gray-300 mt-3 space-y-1",children:[e.jsxs("li",{children:[e.jsx("code",{children:"ServletRequest getRequest()"})," – get original request (wrapped)."]}),e.jsxs("li",{children:[e.jsx("code",{children:"ServletResponse getResponse()"})," – get original response."]}),e.jsxs("li",{children:[e.jsx("code",{children:"void start(Runnable run)"})," – dispatch a thread to process the async task."]}),e.jsxs("li",{children:[e.jsx("code",{children:"void complete()"})," – finish the async processing, commit response."]}),e.jsxs("li",{children:[e.jsx("code",{children:"void dispatch(String path)"})," – forward to another resource (e.g., JSP)."]}),e.jsxs("li",{children:[e.jsx("code",{children:"void setTimeout(long timeoutMs)"})," / ",e.jsx("code",{children:"long getTimeout()"})," – manage timeout."]}),e.jsxs("li",{children:[e.jsx("code",{children:"void addListener(AsyncListener listener)"})," – listen for async events."]})]})]}),e.jsxs("section",{ref:t=>r.current[3]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-red-400",children:"⏱️ Timeout and Error Handling"}),e.jsxs("p",{className:"mt-3 text-gray-300",children:["If an async operation takes too long, the container will call ",e.jsx("code",{children:"AsyncListener.onTimeout()"})," and complete the response with an error. You can set a timeout or implement custom logic."]}),e.jsx(n,{fileModule:D,title:"AsyncTimeoutServlet.java – Setting Timeout",highlightLines:[12,13,20,21,22]})]}),e.jsxs("section",{className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-red-400",children:"👂 AsyncListener – Monitor Async Lifecycle"}),e.jsx("p",{className:"mt-3 text-gray-300",children:"Receive callbacks on async completion, timeout, error, or start. Useful for logging or resource cleanup."}),e.jsx(n,{fileModule:M,title:"CustomAsyncListener.java – Logging async events",highlightLines:[6,7,8,12]})]}),e.jsxs("section",{ref:t=>r.current[4]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-red-400",children:"🏭 Executor Pattern with Async Servlets"}),e.jsxs("p",{className:"mt-3 text-gray-300",children:["Instead of starting raw threads, use a shared thread pool (e.g., ",e.jsx("code",{children:"ExecutorService"}),"). This prevents resource exhaustion."]}),e.jsx(n,{fileModule:z,title:"LongRunningTask.java – Using ExecutorService",highlightLines:[9,16,17]})]}),e.jsxs("section",{className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-red-400",children:"📄 Configuring Async in web.xml"}),e.jsxs("p",{className:"mt-3 text-gray-300",children:["If you prefer XML over annotations, add ",e.jsx("code",{children:"<async-supported>true</async-supported>"})," to servlet and filter definitions."]}),e.jsx(n,{fileModule:_,title:"web.xml – Async Configuration",highlightLines:[4,5,9,10]})]}),e.jsxs("section",{ref:t=>r.current[5]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-red-400",children:"⚠️ Common Pitfalls (Beginners)"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-300 mt-3",children:[e.jsxs("li",{children:[e.jsxs("strong",{children:["Omitting ",e.jsx("code",{children:"asyncSupported=true"})]})," – ",e.jsx("code",{children:"request.startAsync()"})," throws ",e.jsx("code",{children:"IllegalStateException"}),"."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Not calling ",e.jsx("code",{children:"complete()"})]})," – The response hangs; client waits until timeout."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Accessing request/response after container thread returns"})," – The original request/response objects are still valid (they are wrapped), but you must not rely on thread-local data."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Sharing ",e.jsx("code",{children:"AsyncContext"})," across threads without synchronization"]})," – Only one thread should call ",e.jsx("code",{children:"complete()"})," or ",e.jsx("code",{children:"dispatch()"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Starting too many threads without a pool"})," – Can exhaust server resources; always use an ",e.jsx("code",{children:"ExecutorService"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Handling exceptions in async threads"})," – Uncaught exceptions won't propagate to the container; you must manually call ",e.jsx("code",{children:"asyncContext.complete()"})," with error."]})]})]}),e.jsxs("section",{ref:t=>r.current[6]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-red-400",children:"✅ Best Practices (Industry)"}),e.jsxs("ul",{className:"list-decimal list-inside space-y-2 text-gray-300 mt-3",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Always set a timeout"})," – prevent infinite hanging requests."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Use a dedicated thread pool"})," – ",e.jsx("code",{children:"Executors.newCachedThreadPool()"})," or a fixed pool sized appropriately."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Implement ",e.jsx("code",{children:"AsyncListener"})," for critical monitoring"]})," – log timeouts and errors."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Do not hold references to ",e.jsx("code",{children:"HttpSession"})," or other request-scoped objects longer than necessary"]})," – they may cause memory leaks."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Consider using non‑blocking I/O (Servlet 3.1)"})," – ",e.jsx("code",{children:"ReadListener"})," / ",e.jsx("code",{children:"WriteListener"})," for streaming large data."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Test with load tools"})," – async servlets can improve throughput, but misconfiguration can degrade performance."]})]})]}),e.jsxs("section",{ref:t=>r.current[7]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-gray-800",children:[e.jsx("h2",{className:"text-2xl font-semibold text-red-400",children:"📋 Mini Checklist"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3 mt-4",children:["✅ Add asyncSupported=true to @WebServlet (or web.xml)","✅ Call request.startAsync() inside service()","✅ Store AsyncContext for later completion","✅ Always call asyncContext.complete() when done","✅ Set timeout to avoid hanging requests","✅ Use executor service, not raw threads","✅ Implement AsyncListener for error handling","✅ Avoid writing to response before complete()","✅ Handle exceptions in worker threads","✅ Test with concurrent load to measure improvement"].map((t,s)=>e.jsxs("div",{className:"flex items-center gap-2 text-gray-200 text-sm",children:[e.jsx("span",{className:"text-red-400",children:"✓"})," ",t]},s))})]}),e.jsxs("section",{ref:t=>r.current[8]=t,className:"bg-gray-900/50 rounded-2xl p-6 border border-red-500/30",children:[e.jsx("h2",{className:"text-xl font-semibold text-red-400",children:"🧠 Hints – Think Like a Pro"}),e.jsxs("ul",{className:"space-y-2 text-gray-300 italic",children:[e.jsxs("li",{children:["🔍 ",e.jsx("strong",{children:"Observe carefully:"})," In server logs, note that the request thread exits quickly while async task runs on another thread."]}),e.jsxs("li",{children:["⚙️ ",e.jsx("strong",{children:"Try changing:"})," Remove ",e.jsx("code",{children:"asyncSupported=true"})," and see the IllegalStateException."]}),e.jsxs("li",{children:["📂 ",e.jsx("strong",{children:"Think about:"})," How would you implement a chat application where clients long-poll for new messages?"]}),e.jsxs("li",{children:["🧩 ",e.jsx("strong",{children:"Debug:"})," Use AsyncListener to log when timeout or error occurs – helps track misconfigured async tasks."]})]})]}),e.jsx(o,{title:"Asynchronous Servlets FAQs",questions:B}),e.jsx("div",{className:"mt-8",children:e.jsx(a,{note:"Asynchronous servlets are a game-changer for scalability. Students often think they magically make things faster – clarify that they free up container threads, not speed up individual requests. A great live demo: create a servlet that sleeps for 5 seconds synchronously vs asynchronously; show how many concurrent requests can be handled. Emphasise that async is not a silver bullet – only use for I/O-bound or long-polling tasks, not CPU-bound work. Also mention Servlet 3.1 non-blocking I/O for even better scalability."})}),e.jsx("footer",{className:"text-center text-gray-500 text-sm pt-8 border-t border-gray-800",children:"Topic 9: Asynchronous Servlets – Part of Servlet Mastery Series"})]})})},Z=Object.freeze(Object.defineProperty({__proto__:null,default:Y},Symbol.toStringTag,{value:"Module"}));export{Q as T,$ as a,V as b,K as c,Z as d};
