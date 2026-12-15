import{j as e}from"./vendor-react-core-Ba_IschW.js";import{A as i}from"./ApplicationsTopicShell-DAjuDBkd.js";import"./PythonFileLoader-CRAX4ykN.js";import"./PythonCodeBlock-CmHJ0ryV.js";import"./vendor-prism-COBEp15Y.js";import"./FAQTemplate-mYOw9Xf1.js";import"./PlainTextPrint-She3ui1D.js";import"./TeacherSukantaHui-D-JmsjbK.js";import"./vendor-icons-DhXH8U71.js";const a=`import numpy as np

# Topic 9 Lab: Pure-NumPy Multinomial Naive Bayes Spam Detector + High-Precision Thresholding
spam_train = [
    "win free cash prize urgent claim now",
    "urgent claim lottery cash bonus link",
    "free credit loan approved instant transfer",
    "claim free crypto bonus urgent offer",
    "win iphone free click urgent link",
    "exclusive free voucher instant claim"
]
ham_train = [
    "meeting agenda project review tomorrow morning",
    "please verify bank otp transaction alert",
    "assignment deadline friday upload lab code",
    "quarterly budget sheet attached review",
    "lunch schedule team sync project update",
    "invoice payment receipt project services"
]

vocab = sorted(set(" ".join(spam_train + ham_train).split()))
w2i = {w: i for i, w in enumerate(vocab)}

def vectorize(docs):
    mat = np.zeros((len(docs), len(vocab)), dtype=float)
    for r, d in enumerate(docs):
        for w in d.split():
            if w in w2i:
                mat[r, w2i[w]] += 1.0
    return mat

X_s, X_h = vectorize(spam_train), vectorize(ham_train)
alpha = 1.0  # Laplace smoothing cleanly handles unseen words!
V = len(vocab)
log_p_s = np.log((X_s.sum(0) + alpha) / (X_s.sum() + alpha * V))
log_p_h = np.log((X_h.sum(0) + alpha) / (X_h.sum() + alpha * V))
log_prior_s = np.log(len(spam_train) / (len(spam_train) + len(ham_train)))
log_prior_h = np.log(len(ham_train) / (len(spam_train) + len(ham_train)))

def predict_spam_prob(docs):
    X = vectorize(docs)
    ls = X @ log_p_s + log_prior_s
    lh = X @ log_p_h + log_prior_h
    m = np.maximum(ls, lh)
    ps = np.exp(ls - m)
    ph = np.exp(lh - m)
    return ps / (ps + ph)

# Unseen test inbox mixing hard deceptive ham ('urgent project review') with obfuscated spam ('win free cash')!
test_docs = [
    "urgent win free cash prize link",
    "claim instant free bonus transfer",
    "urgent project budget meeting tomorrow",
    "verify transaction otp bank update",
    "free lunch team meeting agenda"
]
y_test = np.array([1, 1, 0, 0, 0])
probs = predict_spam_prob(test_docs)

# High-precision Bayes threshold tau* = 0.85 protects legit urgent project/lunch emails cleanly!
pred_50 = (probs >= 0.50).astype(int)
pred_85 = (probs >= 0.85).astype(int)

fp_50 = int(np.sum((pred_50 == 1) & (y_test == 0)))
fp_85 = int(np.sum((pred_85 == 1) & (y_test == 0)))
tp_85 = int(np.sum((pred_85 == 1) & (y_test == 1)))

assert tp_85 == 2 and fp_85 == 0
print(f"Test Spam Probabilities: {np.round(probs, 3)}")
print(f"Threshold 0.50 -> Legit Blocked (FP)={fp_50} | High-Precision Cutoff 0.85 -> Spam Caught={tp_85}/2, Legit Blocked (FP)={fp_85} | PASS")

`,n=`TOPIC 9 REVISION NOTE — SPAM DETECTION
1. Never block legitimate mail! False Positives hurt 10x worse -> optimize Precision / F_0.5 + high tau*.
2. Always place CountVectorizer / TfidfVectorizer strictly inside Pipeline (no global IDF leaks!).
3. Laplace smoothing (alpha > 0) prevents zero crashes on OOV words in Naive Bayes.
4. Pair char n-grams with Logistic Calibration + temporal split against spammer concept drift.
`,t=[{id:1,question:"Why prioritize Precision (`F_0.5`) over Recall in inbox spam filtering?",shortAnswer:"Blocking an interview, invoice, or OTP causes severe real loss (`C_FP >> C_FN`), while 1 spam email is minor.",explanation:"Blocking an interview, invoice, or OTP causes severe real loss (`C_FP >> C_FN`), while 1 spam email is minor.",hint:"Set high probability threshold tau*.",level:"Basic",codeExample:`# Topic 9: Spam detection
# Key Takeaway Check
rule_check = "tau* = C_fp/(C_fp+C_fn)"`},{id:2,question:"How does global TF-IDF outside Pipeline leak information?",shortAnswer:"IDF computes `log(N/df)` across all rows—including test documents' rare words.",explanation:"IDF computes `log(N/df)` across all rows—including test documents' rare words.",hint:"Fit Tfidf strictly inside train folds.",level:"Basic",codeExample:`# Topic 9: Spam detection
# Key Takeaway Check
rule_check = "Pipeline(Tfidf, Logistic)"`},{id:3,question:"Why is Laplace smoothing (`alpha=1.0`) essential in Multinomial Naive Bayes?",shortAnswer:"Without smoothing, one unseen word in a test email gives P=0, wiping out the entire score!",explanation:"Without smoothing, one unseen word in a test email gives P=0, wiping out the entire score!",hint:"Adds pseudocount alpha > 0.",level:"Basic",codeExample:`# Topic 9: Spam detection
# Key Takeaway Check
rule_check = "(count + a)/(tot + a*V)"`},{id:4,question:"How do character n-grams defeat leetspeak spam (`w1n cr3dit`)?",shortAnswer:"Breaks misspelled words into overlapping 3–5 letter chunks (`win`, `cr3`, `dit`) retaining statistical matches.",explanation:"Breaks misspelled words into overlapping 3–5 letter chunks (`win`, `cr3`, `dit`) retaining statistical matches.",hint:"Combine word + char TF-IDF.",level:"Basic",codeExample:`# Topic 9: Spam detection
# Key Takeaway Check
rule_check = "analyzer='char_wb'"`},{id:5,question:"Why does TF-IDF + L2 Logistic Regression often outperform Naive Bayes on calibration?",shortAnswer:"Naive Bayes multiplies correlated phrases (`win + prize + urgent`) naively pushing predictions to extremes 0.00/0.99.",explanation:"Naive Bayes multiplies correlated phrases (`win + prize + urgent`) naively pushing predictions to extremes 0.00/0.99.",hint:"Use calibrated Logistic Regression.",level:"Basic",codeExample:`# Topic 9: Spam detection
# Key Takeaway Check
rule_check = "log_loss_logreg < nb"`},{id:6,question:"Why check `sublinear_tf=True` on long spam emails?",shortAnswer:"Limits repeated keyword stuffing (`free free free free x50`) via `1 + log(tf)`.",explanation:"Limits repeated keyword stuffing (`free free free free x50`) via `1 + log(tf)`.",hint:"Dampens keyword repetition tricks.",level:"Basic",codeExample:`# Topic 9: Spam detection
# Key Takeaway Check
rule_check = "sublinear_tf=True"`},{id:7,question:"What two-stage UI mitigation balances medium-confidence borderline scores (`0.55..0.85`)?",shortAnswer:"Route `>0.90` directly to Spam, `0.55..0.85` to Promotions/Warning banner, leaving real inbox clean.",explanation:"Route `>0.90` directly to Spam, `0.55..0.85` to Promotions/Warning banner, leaving real inbox clean.",hint:"Three-zone triage protects FP=0.",level:"Basic",codeExample:`# Topic 9: Spam detection
# Key Takeaway Check
rule_check = "clean / warn / quarantine"`},{id:8,question:"Why should URL & Sender Domain Authentication (`SPF/DKIM/DMARC`) complement NLP?",shortAnswer:"Body text alone can mimic bank notices cleanly; domain mismatch exposes phishing instantaneously.",explanation:"Body text alone can mimic bank notices cleanly; domain mismatch exposes phishing instantaneously.",hint:"Combine metadata + text features.",level:"Basic",codeExample:`# Topic 9: Spam detection
# Key Takeaway Check
rule_check = "domain_age + spf_fail"`},{id:9,question:"Why avoid random shuffling across reply-thread emails?",shortAnswer:"Reply chains copy earlier subject lines and quoted text across train and validation.",explanation:"Reply chains copy earlier subject lines and quoted text across train and validation.",hint:"Split chronologically or by Thread_ID.",level:"Intermediate",codeExample:`# Topic 9: Spam detection
# Key Takeaway Check
rule_check = "GroupKFold(Thread_ID)"`},{id:10,question:"Why does Stopword Removal occasionally hurt spam accuracy?",shortAnswer:"Phrases like `'you won'`, `'for free'`, `'to claim'` rely on short prepositions—check CV before dropping stopwords!",explanation:"Phrases like `'you won'`, `'for free'`, `'to claim'` rely on short prepositions—check CV before dropping stopwords!",hint:"Validate stopword impact empirically.",level:"Intermediate",codeExample:`# Topic 9: Spam detection
# Key Takeaway Check
rule_check = "cv_check(stop_words)"`},{id:11,question:"How fast is linear/NB scoring over 20,000-word sparse TF-IDF?",shortAnswer:"Sparse dot products evaluate only active words present in a single email (`O(nnz)` — under 0.5ms!).",explanation:"Sparse dot products evaluate only active words present in a single email (`O(nnz)` — under 0.5ms!).",hint:"Real-time mail-server ready.",level:"Intermediate",codeExample:`# Topic 9: Spam detection
# Key Takeaway Check
rule_check = "O(words_in_email)"`},{id:12,question:"What causes Vocabulary Drift (`out-of-vocabulary growth`) in spam models?",shortAnswer:"Spammers coin brand-new crypto/phish templates monthly while legit tech jargon evolves.",explanation:"Spammers coin brand-new crypto/phish templates monthly while legit tech jargon evolves.",hint:"Track OOV word fraction monthly.",level:"Intermediate",codeExample:`# Topic 9: Spam detection
# Key Takeaway Check
rule_check = "oov_rate + rolling_retrain"`},{id:13,question:"Why inspect Confusion Matrix False Positives carefully?",shortAnswer:"Often exposes legitimate marketing receipts (`'50% off order confirmation'`) sharing words with phishing!",explanation:"Often exposes legitimate marketing receipts (`'50% off order confirmation'`) sharing words with phishing!",hint:"Add negative merchant examples cleanly.",level:"Intermediate",codeExample:`# Topic 9: Spam detection
# Key Takeaway Check
rule_check = "inspect_fp_emails"`},{id:14,question:"Why convert NB probability computation cleanly into Log-Space?",shortAnswer:"Multiplying 500 small probabilities (`1e-4^500`) underflows IEEE floats cleanly to zero!",explanation:"Multiplying 500 small probabilities (`1e-4^500`) underflows IEEE floats cleanly to zero!",hint:"Sum log-probabilities + LogSumExp.",level:"Intermediate",codeExample:`# Topic 9: Spam detection
# Key Takeaway Check
rule_check = "sum(log_p) + log_prior"`},{id:15,question:"What is Hash Vectorizer (`HashingVectorizer`) used for?",shortAnswer:"Fixed-memory streaming text pipelines when dictionaries explode past millions of unique spam URLs.",explanation:"Fixed-memory streaming text pipelines when dictionaries explode past millions of unique spam URLs.",hint:"Low RAM fixed sparse slots.",level:"Intermediate",codeExample:`# Topic 9: Spam detection
# Key Takeaway Check
rule_check = "n_features=2**18"`},{id:16,question:"How do user `'Report Spam'` & `'Not Spam'` clicks train models safely?",shortAnswer:"Weight verified manual un-spam clicks heavily to fix recurring false positive receipts rapidly.",explanation:"Weight verified manual un-spam clicks heavily to fix recurring false positive receipts rapidly.",hint:"Active human feedback loop.",level:"Intermediate",codeExample:`# Topic 9: Spam detection
# Key Takeaway Check
rule_check = "human_unspam_weight"`},{id:17,question:"Why strip HTML tags & decode base64/punycode before tokenization?",shortAnswer:"Raw HTML boilerplate (`<table>, font color`) hides text or fools naive whitespace splitters.",explanation:"Raw HTML boilerplate (`<table>, font color`) hides text or fools naive whitespace splitters.",hint:"Canonical text normalization upfront.",level:"Intermediate",codeExample:`# Topic 9: Spam detection
# Key Takeaway Check
rule_check = "clean_html + unicode_norm"`},{id:18,question:"Why does Multinomial NB beat Gaussian NB on text?",shortAnswer:"Word counts are non-negative discrete counts (`sparse multinomial`), never symmetric bell curves.",explanation:"Word counts are non-negative discrete counts (`sparse multinomial`), never symmetric bell curves.",hint:"Use MultinomialNB or ComplementNB.",level:"Advanced",codeExample:`# Topic 9: Spam detection
# Key Takeaway Check
rule_check = "MultinomialNB"`},{id:19,question:"What is Complement Naive Bayes (`ComplementNB`)?",shortAnswer:"Estimates weights using words from ALL OTHER classes, stabilizing imbalanced datasets (`e.g. 5% spam`).",explanation:"Estimates weights using words from ALL OTHER classes, stabilizing imbalanced datasets (`e.g. 5% spam`).",hint:"Strong baseline on skewed text.",level:"Advanced",codeExample:`# Topic 9: Spam detection
# Key Takeaway Check
rule_check = "ComplementNB"`},{id:20,question:"Why verify latency when considering heavy LLM / Transformer embeddings on email gateways?",shortAnswer:"Large transformers add 50–200ms GPU cost per mail; distill fast rules + TF-IDF first-pass cascade!",explanation:"Large transformers add 50–200ms GPU cost per mail; distill fast rules + TF-IDF first-pass cascade!",hint:"Tiered cascade (`TF-IDF -> deep`).",level:"Advanced",codeExample:`# Topic 9: Spam detection
# Key Takeaway Check
rule_check = "cascade_sla"`},{id:21,question:"Can unsupervised topic clustering identify emerging scam waves?",shortAnswer:"Yes—clustering unhandled user-reported spam discovers fresh lottery/phish templates rapidly.",explanation:"Yes—clustering unhandled user-reported spam discovers fresh lottery/phish templates rapidly.",hint:"Guides rapid label curation.",level:"Advanced",codeExample:`# Topic 9: Spam detection
# Key Takeaway Check
rule_check = "cluster_new_reports"`},{id:22,question:"Why guard against poisoning attacks on collaborative `'Report Spam'` buttons?",shortAnswer:"Competitors mass-flagging valid business newsletters shouldn't auto-poison weights (`require consensus + reputation`).",explanation:"Competitors mass-flagging valid business newsletters shouldn't auto-poison weights (`require consensus + reputation`).",hint:"Audit user label trust scores.",level:"Advanced",codeExample:`# Topic 9: Spam detection
# Key Takeaway Check
rule_check = "reporter_reputation"`},{id:23,question:"Why keep `max_df=0.95` and `min_df=3` inside `TfidfVectorizer`?",shortAnswer:"Drops meaningless 1-time random URLs (`min_df=3`) and universal boilerplate (`max_df=0.95`) shrinking model size cleanly.",explanation:"Drops meaningless 1-time random URLs (`min_df=3`) and universal boilerplate (`max_df=0.95`) shrinking model size cleanly.",hint:"Reduces dimensionality & variance.",level:"Advanced",codeExample:`# Topic 9: Spam detection
# Key Takeaway Check
rule_check = "min_df=3, max_df=0.95"`},{id:24,question:"How should evaluation check SMS vs Corporate Email separately?",shortAnswer:"SMS relies heavily on short links & urgency (`avg 18 words`); Email carries headers & long threads.",explanation:"SMS relies heavily on short links & urgency (`avg 18 words`); Email carries headers & long threads.",hint:"Evaluate slices independently.",level:"Advanced",codeExample:`# Topic 9: Spam detection
# Key Takeaway Check
rule_check = "slice_by_channel"`},{id:25,question:"Summarize Spam Detection engineering:",shortAnswer:"Pipeline-isolated TF-IDF (word + char) + Calibrated NB/LogReg + High-Precision cutoff (`F_0.5`).",explanation:"Pipeline-isolated TF-IDF (word + char) + Calibrated NB/LogReg + High-Precision cutoff (`F_0.5`).",hint:"Protect real emails fiercely.",level:"Advanced",codeExample:`# Topic 9: Spam detection
# Key Takeaway Check
rule_check = "F_0.5 + Pipeline"`}],o={topicIndex:9,title:"Spam detection",badgeCategory:"NLP & Security • Bag-of-Words / TF-IDF, Multinomial NB, Precision Focus & Drift",heroSummary:"Spam Detection converts raw unstructured email/SMS text into sparse **TF-IDF n-gram vectors** inside CV-isolated Pipelines—favoring **extreme Precision (`protecting legit job offers/OTPs from spam folders!`)**, fast inference, and defending against **adversarial obfuscation (`fr33 pr1z3`)**.",kpis:[{label:"Top Priority",value:"Precision (Low FP)",sub:"Never block bank OTPs!"},{label:"Leak Guard",value:"IDF Fit on Train",sub:"Wrap Tfidf in Pipeline!"},{label:"Best Baselines",value:"NB vs Logistic TF-IDF",sub:"<1ms dot-product scoring!"},{label:"Adversarial",value:"Char N-Grams + Rules",sub:"Catch obfuscated spam"}],whatWhyHowWhen:[{tag:"WHAT",heading:"What Pipeline Steps Turn Raw Text Into Classifiable Spam Signals?",body:"Text flows through Normalization -> Tokenization (`word + character n-grams`) -> Term Frequency-Inverse Document Frequency (`TF-IDF`) weighting inside an atomic Pipeline feeding **Multinomial Naive Bayes** or **L2 Logistic Regression**.",bulletPoints:["Word n-grams (`1,2`) catch phrases like `'urgent claim prize'`","Char n-grams (`3,5`) survive spelling tricks like `'c@sh fr33'`","Header/Sender signals (`SPF/DKIM fail, URL domain age`) reinforce text cleanly"]},{tag:"WHY",heading:"Why Precision Matters Far More Than Recall & Why Global IDF Leaks",body:"Missing 1 spam ad (`FN`) triggers minor irritation; sending a genuine bank OTP, tax notice, or interview call (`FP`) silently to Spam inflicts severe customer rage (`C_FP >> C_FN -> F_0.5 / high threshold tau*`)!",bulletPoints:["Fitting `TfidfVectorizer().fit_transform(X_all)` before CV leaks vocabulary & IDF weights!","Laplace smoothing (`alpha > 0`) stops zero-probability crashes on rare unseen tokens","Naive `Accuracy` misleads if legitimate mail dominates 92% of inbox"]},{tag:"HOW",heading:"How Multinomial NB vs TF-IDF Logistic Regression Compare in Production",body:"Multinomial Naive Bayes trains in milliseconds via token log-odds; TF-IDF + L2 Logistic Regression frequently achieves cleaner Precision-Recall calibration at high precision thresholds (`F_0.5`), both scoring in `<0.5ms`!"},{tag:"WHEN",heading:"When Adversarial Concept Drift Demands Continuous Vocabulary Refresh",body:"Spammers rewrite templates daily (`zero-width characters, image-only links, brand impersonation`). Static 2022 vocabularies rot swiftly—requiring rolling quarantine/feedback retrains & sender reputation."}],metaphors:[{title:"Airport VIP Security Guard Never Turning Back Valid Ticket Holders",text:"Quarantining a legitimate password-reset email (`False Positive`) hurts 10x worse than letting one promotional coupon slip (`False Negative`)—so raise cutoff tau* toward Precision >= 98% (`F_0.5`)!"},{title:"Vocabulary Freeze Inside Pipeline",text:"Fitting TF-IDF on the whole corpus before splitting lets the model peek at test-set scam buzzwords ahead of exam day."}],comparisonTable:{title:"Spam Classifier Families & Operational Trade-Offs",headers:["Model Family","Probability Calibration","Inference Speed","Strength"],rows:[["Multinomial Naive Bayes (`alpha=1.0`)","Moderate (extreme push near 0/1)","Ultra-fast (`O(nnz tokens)`) ","Blazing text baseline & rare-word robustness"],["TF-IDF + L2 Logistic Regression","Well Calibrated (low Log-Loss)","Sub-millisecond dot product","Handles correlated n-grams cleanly at high Precision"],["Char N-Gram + URL Metadata GBDT","Requires calibration","Fast (`< 5ms` sparse)","Catches obfuscated phishing (`paypa1.com`)"]]},jargonTerms:[{term:"TF-IDF",definition:"Scales term frequency upward by rarity (`log(N/df)`) down-weighting ubiquitous filler words.",relevance:"Highlights discriminative spam tokens cleanly."},{term:"Laplace Smoothing (`alpha`)",definition:"Adds pseudocount `alpha` per vocabulary word so unseen tokens never zero-out likelihood products.",relevance:"Essential in Multinomial Naive Bayes."},{term:"F_0.5 Score",definition:"Harmonic metric with `beta=0.5` weighting Precision 4x stronger than Recall.",relevance:"Matches inbox intolerance for False Positives."},{term:"Adversarial Obfuscation",definition:"Deliberate leetspeak, homoglyphs (`paypa1`), or invisible Unicode inserted to bypass word blacklists.",relevance:"Combated using char n-grams + normalization."}],studioMode:"cases",formulas:[{name:"Multinomial NB Log-Odds with Laplace Smoothing",equation:"log P(w_j | Spam) = log( (count(w_j, Spam) + alpha) / (Total_Spam_Tokens + alpha*|V|) )",note:"Prevents zero-multiplication wipeout whenever a test email brings an unknown token!"},{name:"Precision-Weighted F_0.5",equation:"F_0.5 = (1.25 * P * R) / (0.25 * P + R)",note:"Enforces `C_FP >> C_FN` preference (`missing 1 promo < quarantining 1 job offer`)."}],caseStudies:[{domain:"University Mail & LMS Notification Filter",title:"F_0.5 Cutoff Stopped Scholarship Announcements Landing in Junk",detail:"Default 0.50 Naive Bayes flagged urgent grant emails using word `'award / urgent'`; raising threshold via calibrated Logistic TF-IDF fixed false alarms.",outcome:"False Positive rate on official university emails dropped from 2.4% down to 0.08%."},{domain:"UPI SMS Phishing Guard",title:"Character N-Grams Caught `kyc-upda7e` Variations Automatically",detail:"Pure word tokenizer treated every daily random typo as unseen noise; adding 3-to-5 character n-grams inside Pipeline kept recall steady.",outcome:"Caught 93% phishing SMS waves without needing daily manual word lists."}],pitfalls:["Calling `vectorizer.fit_transform(all_texts)` outside `Pipeline` prior to train/test split.","Evaluating `alpha=0` Naive Bayes (`breaks instantly on first novel OOV word!`).","Allowing high-recall default 0.50 cutoff to swallow vital bank OTPs (`low Precision`)."],bestPractices:["Always place `TfidfVectorizer` inside the CV `Pipeline`.","Inspect Confusion Matrix FP/FN errors on calibrated cutoffs using `F_0.5` or `Precision >= 99%` tier (`spam folder vs warning banner`).","Use Group/Thread or Temporal splits so ongoing email threads don't split across train & test."],hintPrompt:"Notice in Topic 9's pure-NumPy Multinomial NB lab how Laplace smoothing (`alpha=1.0`) keeps unseen test words stable while thresholding raises Spam Precision to 100%!",diagnosticQuestions:[{id:"t9_d1",scenario:"Why MUST `TfidfVectorizer()` reside inside the sklearn `Pipeline` rather than calling `.fit_transform(X_all)` beforehand?",options:[{label:"A",text:"Pre-fitting leaks test document vocabulary & IDF frequencies directly into training validation"},{label:"B",text:"Pipeline automatically translates English into Python bytes"},{label:"C",text:"Because TF-IDF only works on sorted integers"},{label:"D",text:"Because Laplace smoothing fails outside Pipelines"}],correct:"A",explanation:"IDF weights depend on corpus document frequencies—fitting globally leaks test corpus word distributions."},{id:"t9_d2",scenario:"Quarantining a legitimate medical report (`FP`) costs 10x more than letting one spam newsletter hit inbox (`FN`). What decision adjustment fixes this cleanly?",options:[{label:"A",text:"Raise decision threshold `tau*` toward high Precision (`~0.90+`) & optimize `F_0.5`"},{label:"B",text:"Lower threshold to `tau=0.05` (`F2`)"},{label:"C",text:"Set `alpha=0` Laplace smoothing"},{label:"D",text:"Drop all word unigrams"}],correct:"A",explanation:"High FP penalty (`C_FP = 10*C_FN`) yields `tau* = 10/(10+1) = 0.91`, prioritizing precision (`F_0.5`)."}],labFileName:"spam_detection_lab.py",teacherNote:"In Spam filtering, blocking one real OTP or interview email ruins user trust permanently (`optimize F_0.5 & high-precision thresholds`), always wrap TF-IDF inside your Pipeline, and include character n-grams against text obfuscation!"};function g(){return e.jsx(i,{...o,labCode:a,noteText:n,questions:t})}export{g as default};
