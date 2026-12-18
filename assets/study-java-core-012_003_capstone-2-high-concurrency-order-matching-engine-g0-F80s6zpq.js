import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as r}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as t,T as i}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const a=`/**\r
 * Java Core Tutorial - Module 012_003: High-Concurrency Order Matching Engine\r
 * Topic 0: Trading Engine Architecture - Bids, Asks & Limit Orders\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exchange;\r
\r
public class TradingEngineArchitectureDemo {\r
\r
    public enum Side { BUY, SELL }\r
    public enum OrderType { LIMIT, MARKET }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" CAPSTONE 2: HIGH-CONCURRENCY ORDER MATCHING ENGINE");\r
        System.out.println(" EDUCATOR: SUKANTA HUI | ACADEMIC HUB: BARRACKPORE, WB");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. CORE MARKET TERMINOLOGY:");\r
        System.out.println("  - BID (BUY)   : Buyers want to buy at highest possible price (Sorted DESCENDING).");\r
        System.out.println("  - ASK (SELL)  : Sellers want to sell at lowest possible price (Sorted ASCENDING).");\r
        System.out.println("  - SPREAD      : Lowest Ask Price - Highest Bid Price (Bid-Ask Spread).");\r
        System.out.println("  - CROSS SPREAD: When Best Bid >= Best Ask -> Match & Execute Trade! ⚡\\n");\r
\r
        System.out.println(">>> 2. MATCHING RULE: PRICE-TIME PRIORITY (FIFO):");\r
        System.out.println("  1. Better Price executes first (Higher Buy or Lower Sell).");\r
        System.out.println("  2. At identical price, older order (earlier timestamp) executes first!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_003: High-Concurrency Order Matching Engine\r
Topic 0: Trading Engine Architecture\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PRICE-TIME PRIORITY:\r
   - Price Priority : Best available price gets matched first.\r
   - Time Priority  : First order to arrive at that price gets filled first (FIFO).\r
\r
2. ORDER SIDES:\r
   - Buy Book (Bids): Max-heap or descending sorted map.\r
   - Sell Book (Asks): Min-heap or ascending sorted map.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,s=[{question:"What does 'Price-Time Priority' (FIFO matching) mean in an exchange order book?",shortAnswer:"Orders with better prices (highest bid for buyers, lowest ask for sellers) are always matched first; if multiple orders share the exact same price, the order that was placed earliest in time is filled first.",explanation:"The global standard matching algorithm for financial exchanges (NSE, NASDAQ, LSE).",hint:"Better price matches first; earlier timestamp breaks ties.",level:"Beginner",codeExample:"Comparator.comparing(Order::price).reversed().thenComparing(Order::timestamp)"},{question:"What is the Bid-Ask Spread?",shortAnswer:"The difference between the lowest asking price (Best Ask) from sellers and the highest bidding price (Best Bid) from buyers in the market.",explanation:"A key indicator of market liquidity.",hint:"Lowest Ask minus Highest Bid.",level:"Beginner",codeExample:"BigDecimal spread = bestAsk.getPrice().subtract(bestBid.getPrice());"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_003 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Capstone 2: Order Matching Engine"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Trading Engine Architecture: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Bids, Asks & Limit Orders"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"High-frequency market mechanics: understanding Bids (Buy side), Asks (Sell side), Market Orders, Limit Orders, and Price-Time Priority."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:a,title:"TradingEngineArchitectureDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Order Matching Engine FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{content:o,title:"Module 012_003 Topic 0: Trading Engine Architecture",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_003_topic0_trading_engine_architecture_note.txt"})}),e.jsx(i,{note:"Welcome to Capstone Project 2! We are building a high-speed stock & crypto exchange Order Matching Engine! In trading, buyers place Bids and sellers place Asks. When a buyer bid meets or exceeds a seller ask, a Trade happens! — Sukanta Hui"})]})}const B=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 012_003: High-Concurrency Order Matching Engine\r
 * Topic 1: Order Book Data Structures - NavigableMap & Queues\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exchange;\r
\r
import java.math.BigDecimal;\r
import java.time.Instant;\r
import java.util.*;\r
\r
public class OrderBookDataStructuresDemo {\r
\r
    public record Order(\r
        long orderId,\r
        String symbol,\r
        TradingEngineArchitectureDemo.Side side,\r
        BigDecimal price,\r
        long quantity,\r
        Instant timestamp\r
    ) {}\r
\r
    public static class OrderBook {\r
        // Buy Book: Highest Price First (Descending):\r
        private final NavigableMap<BigDecimal, ArrayDeque<Order>> bids = new TreeMap<>(Collections.reverseOrder());\r
\r
        // Sell Book: Lowest Price First (Ascending):\r
        private final NavigableMap<BigDecimal, ArrayDeque<Order>> asks = new TreeMap<>();\r
\r
        public void addOrder(Order order) {\r
            NavigableMap<BigDecimal, ArrayDeque<Order>> book =\r
                order.side() == TradingEngineArchitectureDemo.Side.BUY ? bids : asks;\r
\r
            book.computeIfAbsent(order.price(), p -> new ArrayDeque<>()).addLast(order);\r
        }\r
\r
        public Optional<BigDecimal> getBestBidPrice() {\r
            return bids.isEmpty() ? Optional.empty() : Optional.of(bids.firstKey());\r
        }\r
\r
        public Optional<BigDecimal> getBestAskPrice() {\r
            return asks.isEmpty() ? Optional.empty() : Optional.of(asks.firstKey());\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: ORDER BOOK DATA STRUCTURES - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        OrderBook book = new OrderBook();\r
        book.addOrder(new Order(1L, "TCS", TradingEngineArchitectureDemo.Side.BUY, new BigDecimal("3500.00"), 100, Instant.now()));\r
        book.addOrder(new Order(2L, "TCS", TradingEngineArchitectureDemo.Side.BUY, new BigDecimal("3520.00"), 50, Instant.now()));\r
        book.addOrder(new Order(3L, "TCS", TradingEngineArchitectureDemo.Side.SELL, new BigDecimal("3530.00"), 75, Instant.now()));\r
\r
        System.out.println("Best Bid (Highest Buyer) : ₹" + book.getBestBidPrice().orElse(BigDecimal.ZERO));\r
        System.out.println("Best Ask (Lowest Seller) : ₹" + book.getBestAskPrice().orElse(BigDecimal.ZERO));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_003: High-Concurrency Order Matching Engine\r
Topic 1: Order Book Data Structures\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ORDER BOOK DESIGN:\r
   - 'NavigableMap<BigDecimal, ArrayDeque<Order>>' provides:\r
     * O(log N) price level insertion.\r
     * O(1) top-of-book lookup ('firstKey()').\r
     * O(1) FIFO order matching within a price level ('ArrayDeque.pollFirst()').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,u=[{question:"Why is ArrayDeque preferred over LinkedList for holding orders at each price level?",shortAnswer:"ArrayDeque provides contiguous memory locality, lower memory overhead (no node pointers), and zero GC node allocation churn, leading to significantly better cache performance and lower latency.",explanation:"High-performance memory layout optimization.",hint:"Contiguous array memory locality and zero node allocation overhead.",level:"Intermediate",codeExample:"NavigableMap<BigDecimal, ArrayDeque<Order>>"},{question:"What is the time complexity of retrieving the top best bid or best ask in a TreeMap-based order book?",shortAnswer:"O(1) amortized when cached, or O(log P) where P is the number of distinct price levels in the Red-Black tree.",explanation:"Efficient lookups for top of book.",hint:"O(log P) navigation in Red-Black tree.",level:"Intermediate",codeExample:"map.firstKey(); // Best price level"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_003 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Capstone 2: Order Matching Engine"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Order Book Data Structures: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"NavigableMap & Queues"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"High-speed memory layout: structuring Bid and Ask books with NavigableMap<BigDecimal, ArrayDeque<Order>> for O(1) price head access."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:c,title:"OrderBookDataStructuresDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Order Matching Engine FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{content:d,title:"Module 012_003 Topic 1: Order Book Data Structures",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_003_topic1_order_book_data_structures_note.txt"})}),e.jsx(i,{note:"Notice why we use TreeMap with Collections.reverseOrder() for Bids! The highest bidder sits right at the top (firstKey()) for instantaneous O(1) lookup when a seller arrives! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 012_003: High-Concurrency Order Matching Engine\r
 * Topic 2: The Matching Algorithm - Partial & Full Fills\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exchange;\r
\r
import java.math.BigDecimal;\r
import java.time.Instant;\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class TheMatchingAlgorithmDemo {\r
\r
    public record Trade(long matchId, long buyOrderId, long sellOrderId, BigDecimal price, long matchedQty, Instant time) {}\r
\r
    public static class LimitOrder {\r
        long id;\r
        TradingEngineArchitectureDemo.Side side;\r
        BigDecimal price;\r
        long remainingQty;\r
\r
        public LimitOrder(long id, TradingEngineArchitectureDemo.Side side, BigDecimal price, long qty) {\r
            this.id = id; this.side = side; this.price = price; this.remainingQty = qty;\r
        }\r
    }\r
\r
    public static List<Trade> match(LimitOrder incoming, List<LimitOrder> restingOppositeOrders) {\r
        List<Trade> executedTrades = new ArrayList<>();\r
        long matchCounter = 1L;\r
\r
        for (LimitOrder resting : restingOppositeOrders) {\r
            if (incoming.remainingQty <= 0) break;\r
\r
            // Check if price crosses spread:\r
            boolean canMatch = incoming.side == TradingEngineArchitectureDemo.Side.BUY\r
                ? incoming.price.compareTo(resting.price) >= 0\r
                : incoming.price.compareTo(resting.price) <= 0;\r
\r
            if (!canMatch) break;\r
\r
            long fillQty = Math.min(incoming.remainingQty, resting.remainingQty);\r
            incoming.remainingQty -= fillQty;\r
            resting.remainingQty -= fillQty;\r
\r
            executedTrades.add(new Trade(\r
                matchCounter++,\r
                incoming.side == TradingEngineArchitectureDemo.Side.BUY ? incoming.id : resting.id,\r
                incoming.side == TradingEngineArchitectureDemo.Side.SELL ? incoming.id : resting.id,\r
                resting.price, // Execution price is resting order price (Maker price)!\r
                fillQty,\r
                Instant.now()\r
            ));\r
        }\r
        return executedTrades;\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: THE MATCHING ALGORITHM - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        LimitOrder restingAsk = new LimitOrder(101L, TradingEngineArchitectureDemo.Side.SELL, new BigDecimal("3500.00"), 60);\r
        LimitOrder incomingBid = new LimitOrder(201L, TradingEngineArchitectureDemo.Side.BUY, new BigDecimal("3500.00"), 100);\r
\r
        List<Trade> trades = match(incomingBid, List.of(restingAsk));\r
\r
        System.out.println("Executed Trade Results:");\r
        trades.forEach(t -> System.out.println("  ⚡ MATCH: " + t.matchedQty() + " shares @ ₹" + t.price()));\r
        System.out.println("Incoming Bid Remaining Qty: " + incomingBid.remainingQty + " shares (Resting on book)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,p=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_003: High-Concurrency Order Matching Engine\r
Topic 2: The Matching Algorithm\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MATCHING MECHANICS:\r
   - Taker Order : The incoming aggressor order.\r
   - Maker Order : The passive resting order already in the book.\r
   - Trade Price : Executed at the Maker (resting) order's price!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,h=[{question:"Why is the execution price of a matched trade determined by the resting Maker order rather than the incoming Taker order?",shortAnswer:"Because the resting order was placed earlier in time and advertised a firm commitment at that price; the incoming taker accepted that resting liquidity, so the trade settles at the resting limit price.",explanation:"Fundamental pricing rule in continuous double auctions.",hint:"Settles at the resting maker's price because that liquidity was posted first.",level:"Intermediate",codeExample:"BigDecimal tradePrice = restingOrder.getPrice();"},{question:"What happens to the remaining unfilled quantity of a Limit Order after all crossing orders are exhausted?",shortAnswer:"The remaining quantity is inserted as a resting limit order into the matching book at its designated price level, providing liquidity for future incoming orders.",explanation:"Transitions from active taker to passive resting maker.",hint:"Enters the order book as a resting order.",level:"Beginner",codeExample:"if (order.getRemainingQty() > 0) book.addOrder(order);"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_003 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Capstone 2: Order Matching Engine"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Matching Algorithm: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Partial & Full Fills"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Crossing the spread: implementing full fills, partial quantity deductions, trade generation, and resting limit order insertions."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:g,title:"TheMatchingAlgorithmDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Order Matching Engine FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{content:p,title:"Module 012_003 Topic 2: The Matching Algorithm",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_003_topic2_the_matching_algorithm_note.txt"})}),e.jsx(i,{note:"When an order arrives, we check if it crosses the spread! If Priya wants to buy 100 shares at ₹3500 and Rohan is selling 60 shares at ₹3500, a Trade of 60 shares executes immediately, and Priya's remaining 40 shares stay on the book! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 012_003: High-Concurrency Order Matching Engine\r
 * Topic 3: Ultra-Low Latency - Zero-GC Allocation Patterns\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exchange;\r
\r
public class UltraLowLatencyZeroGCDemo {\r
\r
    // Mutable reusable event object to eliminate GC allocations on hot path:\r
    public static class OrderEvent {\r
        long orderId;\r
        long priceMicros; // Store ₹3500.50 as integer 3500500000 (No BigDecimal heap allocation!)\r
        long quantity;\r
\r
        public void reset(long id, long priceMicros, long qty) {\r
            this.orderId = id;\r
            this.priceMicros = priceMicros;\r
            this.quantity = qty;\r
        }\r
    }\r
\r
    public static class EventRingBuffer {\r
        private final OrderEvent[] buffer;\r
        private final int mask;\r
        private long sequence = 0L;\r
\r
        public EventRingBuffer(int capacityPowerOfTwo) {\r
            this.mask = capacityPowerOfTwo - 1;\r
            this.buffer = new OrderEvent[capacityPowerOfTwo];\r
            for (int i = 0; i < capacityPowerOfTwo; i++) {\r
                buffer[i] = new OrderEvent(); // Pre-allocated once at startup!\r
            }\r
        }\r
\r
        public OrderEvent next() {\r
            return buffer[(int) (sequence++ & mask)];\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: ZERO-GC LOW LATENCY PATTERNS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        EventRingBuffer ringBuffer = new EventRingBuffer(1024);\r
\r
        // Hot loop reusing existing pre-allocated objects with zero GC overhead:\r
        for (int i = 0; i < 5; i++) {\r
            OrderEvent event = ringBuffer.next();\r
            event.reset(1000L + i, 3500000000L, 50);\r
            System.out.println("   [HOT PATH]: Reused event buffer slot for order: " + event.orderId);\r
        }\r
\r
        System.out.println("\\n>>> ZERO HEAP ALLOCATIONS ON CRITICAL MATCHING LOOP! ✅");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_003: High-Concurrency Order Matching Engine\r
Topic 3: Ultra-Low Latency & Zero-GC Patterns\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LOW LATENCY TECHNIQUES:\r
   - Object Pooling & Ring Buffers (LMAX Disruptor pattern).\r
   - Primitive prices (fixed-point micro-integers instead of 'BigDecimal' objects).\r
   - Avoiding autoboxing and wrapper types on the hot execution path.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,f=[{question:"Why do low-latency trading engines store prices as long integers (micro-units) rather than BigDecimal objects?",shortAnswer:"BigDecimal is an immutable heap object requiring memory allocation, pointer dereferencing, and GC overhead for every calculation; storing prices as scaled 64-bit primitive longs allows hardware registers and CPU ALU arithmetic with zero heap allocation.",explanation:"Essential low-latency optimization technique.",hint:"Eliminates heap allocation and allows CPU register-level integer math.",level:"Advanced",codeExample:"long priceMicros = 3500500000L; // ₹3,500.50 scaled by 10^6"},{question:"What is the core design principle of the LMAX Disruptor Ring Buffer?",shortAnswer:"Pre-allocating a fixed power-of-two array of mutable event objects at JVM startup and cycling through them using bitwise masking (seq & mask), ensuring zero runtime memory allocation and high CPU L1/L2 cache line hits.",explanation:"The industry standard for sub-microsecond event messaging.",hint:"Pre-allocated circular buffer accessed via bitwise sequence masking.",level:"Advanced",codeExample:"OrderEvent event = ringBuffer[sequence & mask];"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_003 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Capstone 2: Order Matching Engine"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Ultra-Low Latency: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Zero-GC Allocation Patterns"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Microsecond engineering: object pooling, primitive specialized collections, and minimizing heap allocations to eliminate Stop-the-World GC pauses."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:y,title:"UltraLowLatencyZeroGCDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Order Matching Engine FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{content:b,title:"Module 012_003 Topic 3: Ultra-Low Latency & Zero-GC",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_003_topic3_ultralow_latency_zerogc_note.txt"})}),e.jsx(i,{note:"In high-frequency trading (HFT), a 5-millisecond GC pause can cost millions of rupees! We avoid creating new temporary objects on the hot path by reusing pre-allocated event objects (Ring Buffer pattern)! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),O=`/**\r
 * Java Core Tutorial - Module 012_003: High-Concurrency Order Matching Engine\r
 * Topic 4: Parallel Ingestion with Java 21 Virtual Threads\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exchange;\r
\r
import java.util.concurrent.ExecutorService;\r
import java.util.concurrent.Executors;\r
import java.util.concurrent.atomic.LongAdder;\r
\r
public class ParallelOrderIngestionVirtualThreadsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: PARALLEL ORDER INGESTION & VIRTUAL THREADS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        LongAdder ingestedOrders = new LongAdder();\r
        int clientCount = 50_000;\r
\r
        System.out.println(">>> Spawning " + clientCount + " Virtual Threads to simulate concurrent trader connections...");\r
\r
        long startTime = System.currentTimeMillis();\r
\r
        try (ExecutorService executor = Executors.newVirtualThreadPerTaskExecutor()) {\r
            for (int i = 0; i < clientCount; i++) {\r
                executor.submit(() -> {\r
                    // Simulate parsing inbound FIX/WebSocket message:\r
                    ingestedOrders.increment();\r
                });\r
            }\r
        } // Auto-awaits completion of all virtual threads!\r
\r
        long duration = System.currentTimeMillis() - startTime;\r
\r
        System.out.println(">>> INGESTION PERFORMANCE:");\r
        System.out.println("  - Total Virtual Threads Processed : " + ingestedOrders.sum());\r
        System.out.println("  - Time Taken                     : " + duration + " ms");\r
        System.out.println("  - Throughput                     : " + (ingestedOrders.sum() * 1000L / Math.max(1, duration)) + " orders/sec");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,E=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_003: High-Concurrency Order Matching Engine\r
Topic 4: Parallel Ingestion with Virtual Threads\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. VIRTUAL THREADS IN ORDER GATEWAYS:\r
   - 'Executors.newVirtualThreadPerTaskExecutor()' provides one thread per inbound connection.\r
   - Millions of virtual threads mount onto a handful of carrier OS threads.\r
   - Non-blocking I/O suspends the continuation without blocking operating system threads.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,A=[{question:"Why are Java 21 Virtual Threads ideal for network ingestion gateways in high-throughput exchanges?",shortAnswer:"Because network gateways spend most time waiting on I/O sockets; virtual threads have lightweight stacks (~few KB vs 1MB OS threads) and unmount during I/O wait without consuming OS thread handles, supporting millions of concurrent connections.",explanation:"JEP 444 virtual thread architecture.",hint:"Lightweight user-mode threads unmount during socket I/O waits.",level:"Intermediate",codeExample:"Executors.newVirtualThreadPerTaskExecutor()"},{question:"Why should LongAdder be used instead of AtomicLong for measuring global ingested order counts?",shortAnswer:"LongAdder stripes internal counters across multiple cells to eliminate thread contention and CPU cache-line bouncing under extreme multi-threaded increment bursts.",explanation:"High-concurrency striped counter in java.util.concurrent.atomic.",hint:"Striped internal cells eliminate CAS cache-line contention.",level:"Intermediate",codeExample:"LongAdder counter = new LongAdder(); counter.increment();"}];function k(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_003 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Capstone 2: Order Matching Engine"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Parallel Ingestion: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Java 21 Virtual Threads"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Massive scale concurrency: ingesting 100,000+ incoming WebSocket orders concurrently using Java 21 Virtual Threads (newVirtualThreadPerTaskExecutor)."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:O,title:"ParallelOrderIngestionVirtualThreadsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Order Matching Engine FAQs",questions:A})}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{content:E,title:"Module 012_003 Topic 4: Parallel Order Ingestion with Virtual Threads",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_003_topic4_parallel_order_ingestion_virtual_threads_note.txt"})}),e.jsx(i,{note:"Java 21 Virtual Threads are a game changer for financial gateways! Instead of capping your thread pool at 200 platform threads, you can effortlessly spawn 100,000 virtual threads to handle connections from thousands of traders! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"}));export{B as T,j as a,C as b,M as c,N as d};
