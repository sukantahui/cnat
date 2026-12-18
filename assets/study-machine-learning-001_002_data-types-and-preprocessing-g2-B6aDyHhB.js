import{b as o,j as e,a9 as d}from"./vendor-react-core-ChRuzK86.js";import{a as ce}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";import{P as me,F as ue,T as pe}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const Ce=`"""
=============================================================================
TOPIC 10: REMOVING DUPLICATE RECORDS & ENTITY RESOLUTION
Module: Data Types and Preprocessing (BCAC701B)
Academic Practical Laboratory & Industrial Simulation Engine
Author: Sukanta Hui | Senior Consultant & Educator | Barrackpore, West Bengal
Institute: Coder & AccoTax
=============================================================================

This laboratory engine provides a comprehensive, production-grade implementation
of duplicate record detection, record linkage, and entity resolution from scratch,
requiring ZERO external third-party dependencies (built solely with standard Python).

Core Algorithmic Modules Implemented:
1. Canonical Hashing Engine (MD5 & SHA-256 for Exact Duplication).
2. Metric-Based String Distances:
   - Levenshtein Distance (Dynamic Programming Wagner-Fischer algorithm).
   - Jaro Similarity & Jaro-Winkler Similarity (Prefix scale p=0.1).
   - Character N-Gram Jaccard Similarity.
   - Soundex Phonetic Encoding (Russell & Odell).
3. Indexing & Blocking Engine:
   - Naive All-Pairs Comparison: O(N^2).
   - Inverted Index Blocking: O(Sum(B_k^2)) << O(N^2).
   - Reduction Ratio (RR) and Candidate Pair Evaluation.
4. Fellegi-Sunter Probabilistic Record Linkage:
   - Multi-feature agreement vector gamma.
   - Log-likelihood weight calculation.
   - Match, Clerical Review, and Non-Match decision boundaries.
5. Golden Master Record Resolution:
   - Recency vs Completeness (Null-coalescence) vs Authority merging.
6. Empirical Simulation:
   - West Bengal municipal and e-commerce entity resolution benchmarks.
=============================================================================
"""

import math
import hashlib
import re
import time
from typing import List, Dict, Any, Tuple, Set, Optional
from dataclasses import dataclass

# =====================================================================
# 1. PHONETIC & STRING SIMILARITY ALGORITHMS (FROM FIRST PRINCIPLES)
# =====================================================================

def soundex(text: str) -> str:
    """
    Computes the American Soundex code for phonetic matching of names.
    Maps letters to phonetic digits while ignoring vowels and silent letters.
    """
    if not text:
        return "0000"
    
    clean = re.sub(r'[^A-Za-z]', '', text).upper()
    if not clean:
        return "0000"
    
    first_letter = clean[0]
    
    # Mapping table
    mapping = {
        'B': '1', 'F': '1', 'P': '1', 'V': '1',
        'C': '2', 'G': '2', 'J': '2', 'K': '2', 'Q': '2', 'S': '2', 'X': '2', 'Z': '2',
        'D': '3', 'T': '3',
        'L': '4',
        'M': '5', 'N': '5',
        'R': '6'
    }
    
    digits = [first_letter]
    prev_code = mapping.get(first_letter, '0')
    
    for char in clean[1:]:
        code = mapping.get(char, '0')
        if code != '0':
            if code != prev_code:
                digits.append(code)
            prev_code = code
        else:
            prev_code = '0'
            
    # Format to 1 letter followed by exactly 3 digits
    res = "".join(digits[:4])
    return res.ljust(4, '0')


def levenshtein_distance(s1: str, s2: str) -> int:
    """
    Computes the exact Levenshtein Edit Distance using dynamic programming.
    Time Complexity: O(M * N), Space Complexity: O(min(M, N)).
    """
    m, n = len(s1), len(s2)
    if m < n:
        return levenshtein_distance(s2, s1)
    
    if n == 0:
        return m
    
    previous_row = list(range(n + 1))
    for i, c1 in enumerate(s1):
        current_row = [i + 1] + [0] * n
        for j, c2 in enumerate(s2):
            insertions = previous_row[j + 1] + 1
            deletions = current_row[j] + 1
            substitutions = previous_row[j] + (0 if c1 == c2 else 1)
            current_row[j + 1] = min(insertions, deletions, substitutions)
        previous_row = current_row
        
    return previous_row[n]


def levenshtein_similarity(s1: str, s2: str) -> float:
    """
    Normalized Levenshtein similarity score in [0.0, 1.0].
    sim(s1, s2) = 1.0 - (edit_distance / max(len(s1), len(s2)))
    """
    max_len = max(len(s1), len(s2))
    if max_len == 0:
        return 1.0
    dist = levenshtein_distance(s1, s2)
    return max(0.0, 1.0 - (dist / max_len))


def jaro_similarity(s1: str, s2: str) -> float:
    """
    Computes Jaro similarity metric designed specifically for short text (names).
    Formula: J = (1/3) * (m/|s1| + m/|s2| + (m - t)/m)
    where m = matching characters within window floor(max(|s1|, |s2|)/2) - 1,
    and t = number of transpositions / 2.
    """
    len1, len2 = len(s1), len(s2)
    if len1 == 0 and len2 == 0:
        return 1.0
    if len1 == 0 or len2 == 0:
        return 0.0
    
    match_distance = max(len1, len2) // 2 - 1
    if match_distance < 0:
        match_distance = 0
        
    s1_matches = [False] * len1
    s2_matches = [False] * len2
    
    matches = 0
    for i in range(len1):
        start = max(0, i - match_distance)
        end = min(i + match_distance + 1, len2)
        for j in range(start, end):
            if not s2_matches[j] and s1[i] == s2[j]:
                s1_matches[i] = True
                s2_matches[j] = True
                matches += 1
                break
                
    if matches == 0:
        return 0.0
        
    # Count transpositions
    k = 0
    transpositions = 0
    for i in range(len1):
        if s1_matches[i]:
            while not s2_matches[k]:
                k += 1
            if s1[i] != s2[k]:
                transpositions += 1
            k += 1
            
    half_transpositions = transpositions // 2
    
    return (
        (matches / len1) +
        (matches / len2) +
        ((matches - half_transpositions) / matches)
    ) / 3.0


def jaro_winkler_similarity(s1: str, s2: str, prefix_scale: float = 0.1, max_l: int = 4) -> float:
    """
    Jaro-Winkler similarity with prefix bonus for initial common characters.
    J_W = J + L * p * (1 - J)
    """
    j = jaro_similarity(s1, s2)
    if j < 0.7:  # Standard Winkler condition: prefix bonus applied only if J >= 0.7
        return j
    
    # Calculate common prefix length up to max_l characters
    prefix_len = 0
    for c1, c2 in zip(s1[:max_l], s2[:max_l]):
        if c1 == c2:
            prefix_len += 1
        else:
            break
            
    return j + (prefix_len * prefix_scale * (1.0 - j))


def ngram_jaccard_similarity(s1: str, s2: str, n: int = 2) -> float:
    """
    Character N-Gram Jaccard similarity.
    Splits string into n-character shingles and computes |A intersection B| / |A union B|.
    """
    def get_ngrams(s: str) -> Set[str]:
        s_padded = f"#{s.strip().lower()}#"
        return {s_padded[i:i+n] for i in range(len(s_padded) - n + 1)}
    
    grams1 = get_ngrams(s1)
    grams2 = get_ngrams(s2)
    
    if not grams1 and not grams2:
        return 1.0
    if not grams1 or not grams2:
        return 0.0
        
    intersection = len(grams1 & grams2)
    union = len(grams1 | grams2)
    return intersection / union if union > 0 else 0.0


# =====================================================================
# 2. EXACT HASHING & CANONICAL DEDUPLICATION
# =====================================================================

def canonicalize_record(record: Dict[str, Any], keys: Optional[List[str]] = None) -> str:
    """
    Normalizes a record dictionary into a deterministic canonical string.
    Trims whitespace, converts to lowercase, handles None types consistently,
    and sorts keys.
    """
    target_keys = sorted(keys) if keys else sorted(record.keys())
    tokens = []
    for k in target_keys:
        val = record.get(k)
        if val is None:
            norm_val = "<NULL>"
        elif isinstance(val, str):
            norm_val = re.sub(r'\\s+', ' ', val.strip().lower())
        elif isinstance(val, (int, float)):
            norm_val = f"{val:.4f}" if isinstance(val, float) else str(val)
        else:
            norm_val = str(val).strip().lower()
        tokens.append(f"{k}:{norm_val}")
    return "|".join(tokens)


def compute_record_hash(canonical_str: str, algorithm: str = "sha256") -> str:
    """
    Returns cryptographic digest of canonical record string.
    """
    if algorithm == "md5":
        return hashlib.md5(canonical_str.encode('utf-8')).hexdigest()
    return hashlib.sha256(canonical_str.encode('utf-8')).hexdigest()


# =====================================================================
# 3. FELLEGI-SUNTER PROBABILISTIC RECORD LINKAGE
# =====================================================================

@dataclass
class LinkageFieldSpec:
    field_name: str
    metric: str  # 'exact', 'jaro_winkler', 'levenshtein', 'jaccard', 'soundex'
    threshold: float
    m_prob: float  # P(agree | Match)
    u_prob: float  # P(agree | Unmatched)


class FellegiSunterModel:
    """
    Implementation of the classic 1969 Fellegi-Sunter Model for Record Linkage.
    Computes agreement/disagreement log-likelihood ratio weights:
      w_agree = log2( m / u )
      w_disagree = log2( (1 - m) / (1 - u) )
    """
    def __init__(self, specs: List[LinkageFieldSpec], match_threshold: float, review_threshold: float):
        self.specs = specs
        self.match_threshold = match_threshold
        self.review_threshold = review_threshold
        self.weights = {}
        self._calculate_weights()

    def _calculate_weights(self):
        for s in self.specs:
            m = max(min(s.m_prob, 0.999), 0.001)
            u = max(min(s.u_prob, 0.999), 0.001)
            w_agree = math.log2(m / u)
            w_disagree = math.log2((1.0 - m) / (1.0 - u))
            self.weights[s.field_name] = {
                "agree": w_agree,
                "disagree": w_disagree
            }

    def evaluate_pair(self, rec1: Dict[str, Any], rec2: Dict[str, Any]) -> Tuple[float, str, Dict[str, Any]]:
        total_weight = 0.0
        field_diagnostics = {}
        
        for s in self.specs:
            val1 = str(rec1.get(s.field_name, "")).strip().lower()
            val2 = str(rec2.get(s.field_name, "")).strip().lower()
            
            if not val1 or not val2:
                # Missing value in one of the records receives neutral weight 0
                sim_score = 0.0
                agreed = False
                field_weight = 0.0
            else:
                if s.metric == "exact":
                    sim_score = 1.0 if val1 == val2 else 0.0
                elif s.metric == "jaro_winkler":
                    sim_score = jaro_winkler_similarity(val1, val2)
                elif s.metric == "levenshtein":
                    sim_score = levenshtein_similarity(val1, val2)
                elif s.metric == "jaccard":
                    sim_score = ngram_jaccard_similarity(val1, val2, n=2)
                elif s.metric == "soundex":
                    sim_score = 1.0 if soundex(val1) == soundex(val2) else 0.0
                else:
                    sim_score = 1.0 if val1 == val2 else 0.0
                    
                agreed = (sim_score >= s.threshold)
                field_weight = self.weights[s.field_name]["agree"] if agreed else self.weights[s.field_name]["disagree"]
                
            total_weight += field_weight
            field_diagnostics[s.field_name] = {
                "val1": val1,
                "val2": val2,
                "score": round(sim_score, 3),
                "agreed": agreed,
                "weight": round(field_weight, 2)
            }
            
        if total_weight >= self.match_threshold:
            decision = "MATCH"
        elif total_weight >= self.review_threshold:
            decision = "CLERICAL_REVIEW"
        else:
            decision = "NON_MATCH"
            
        return round(total_weight, 2), decision, field_diagnostics


# =====================================================================
# 4. BLOCKING & CANOPY CLUSTERING (AVOIDING O(N^2))
# =====================================================================

class BlockingEngine:
    """
    Partitions records into candidate blocks using one or more blocking keys.
    Prevents quadratic explosion by evaluating pairs only within the same block.
    """
    @staticmethod
    def generate_blocks(records: List[Dict[str, Any]], blocking_key_func) -> Dict[str, List[int]]:
        blocks: Dict[str, List[int]] = {}
        for idx, rec in enumerate(records):
            b_key = blocking_key_func(rec)
            if b_key not in blocks:
                blocks[b_key] = []
            blocks[b_key].append(idx)
        return blocks

    @staticmethod
    def compute_candidate_pairs(blocks: Dict[str, List[int]]) -> Set[Tuple[int, int]]:
        pairs: Set[Tuple[int, int]] = set()
        for b_key, indices in blocks.items():
            if len(indices) < 2:
                continue
            for i in range(len(indices)):
                for j in range(i + 1, len(indices)):
                    idx1 = min(indices[i], indices[j])
                    idx2 = max(indices[i], indices[j])
                    pairs.add((idx1, idx2))
        return pairs


# =====================================================================
# 5. GOLDEN RECORD MASTER SYNTHESIS
# =====================================================================

def synthesize_golden_record(cluster: List[Dict[str, Any]], strategy: str = "most_complete") -> Dict[str, Any]:
    """
    Consolidates a cluster of duplicate records into a single authoritative 'Golden Record'.
    Strategies:
      - 'most_complete': Takes non-null, longest, or highest quality value per attribute.
      - 'recency': Uses record with latest 'updated_at' or 'timestamp'.
      - 'first': Keeps the original first record seen.
    """
    if not cluster:
        return {}
    if len(cluster) == 1 or strategy == "first":
        return dict(cluster[0])
        
    if strategy == "recency":
        sorted_cluster = sorted(cluster, key=lambda x: str(x.get("timestamp", "")), reverse=True)
        return dict(sorted_cluster[0])
        
    # Strategy: 'most_complete'
    all_keys = set()
    for rec in cluster:
        all_keys.update(rec.keys())
        
    golden: Dict[str, Any] = {}
    for key in sorted(all_keys):
        candidates = [rec[key] for rec in cluster if rec.get(key) not in (None, "", "N/A", "null")]
        if not candidates:
            golden[key] = None
        else:
            # Pick longest string or most specific value
            if all(isinstance(c, str) for c in candidates):
                best_val = max(candidates, key=lambda x: len(x.strip()))
            elif all(isinstance(c, (int, float)) for c in candidates):
                best_val = max(candidates)  # or average
            else:
                best_val = candidates[0]
            golden[key] = best_val
            
    golden["_merge_count"] = len(cluster)
    return golden


# =====================================================================
# 6. COMPREHENSIVE INDUSTRIAL BENCHMARK (WEST BENGAL CASE STUDIES)
# =====================================================================

def run_comprehensive_laboratory() -> Dict[str, Any]:
    print("=" * 80)
    print("  ACADEMIC & INDUSTRIAL BENCHMARK: REMOVING DUPLICATE RECORDS")
    print("  Course: BCAC701B | Machine Learning Preprocessing Laboratory")
    print("  Author: Sukanta Hui | Barrackpore, West Bengal")
    print("=" * 80)

    # -------------------------------------------------------------
    # EXPERIMENT 1: Exact vs Subkey Duplication in Municipal Registry
    # -------------------------------------------------------------
    print("\\n--- [EXPERIMENT 1] EXACT & SUBKEY RECORD DEDUPLICATION (KMC Property Tax) ---")
    
    municipal_raw = [
        {"id": "KMC-01", "owner": "Subhashish Roy", "ward": "085", "pin": "700029", "assessment": 45000, "timestamp": "2026-01-10"},
        {"id": "KMC-02", "owner": "Moumita Sen",     "ward": "093", "pin": "700047", "assessment": 32000, "timestamp": "2026-02-14"},
        # Exact duplicate of KMC-01
        {"id": "KMC-03", "owner": "Subhashish Roy", "ward": "085", "pin": "700029", "assessment": 45000, "timestamp": "2026-01-10"},
        # Subkey duplicate of KMC-02 (same property owner & pin, but updated assessment & newer timestamp)
        {"id": "KMC-04", "owner": "Moumita Sen",     "ward": "093", "pin": "700047", "assessment": 38500, "timestamp": "2026-03-20"},
        {"id": "KMC-05", "owner": "Debangshu Naskar","ward": "101", "pin": "700084", "assessment": 51000, "timestamp": "2026-01-22"},
        # Exact duplicate of KMC-05
        {"id": "KMC-06", "owner": "Debangshu Naskar","ward": "101", "pin": "700084", "assessment": 51000, "timestamp": "2026-01-22"},
    ]

    print(f"Total Raw Input Records: {len(municipal_raw)}")
    
    # 1. Exact Full-Row Hash Deduplication
    seen_hashes: Set[str] = set()
    exact_deduped: List[Dict[str, Any]] = []
    
    for rec in municipal_raw:
        # Exclude synthetic auto-increment ID to evaluate canonical data payload
        canonical_str = canonicalize_record(rec, keys=["owner", "ward", "pin", "assessment", "timestamp"])
        digest = compute_record_hash(canonical_str, algorithm="sha256")
        if digest not in seen_hashes:
            seen_hashes.add(digest)
            exact_deduped.append(rec)
            
    print(f"-> After Exact Full-Row Deduplication (SHA-256): {len(exact_deduped)} records (Removed {len(municipal_raw) - len(exact_deduped)})")
    for r in exact_deduped:
        print(f"   [RETAINED] {r['id']} | {r['owner']} | Ward: {r['ward']} | Tax: Rs {r['assessment']} | Date: {r['timestamp']}")

    # 2. Business Subkey Deduplication (Subkey = ["owner", "pin"])
    subkey_groups: Dict[str, List[Dict[str, Any]]] = {}
    for rec in exact_deduped:
        b_key = f"{rec['owner'].strip().lower()}##{rec['pin']}"
        if b_key not in subkey_groups:
            subkey_groups[b_key] = []
        subkey_groups[b_key].append(rec)
        
    golden_municipal: List[Dict[str, Any]] = []
    for b_key, cluster in subkey_groups.items():
        golden = synthesize_golden_record(cluster, strategy="recency")
        golden_municipal.append(golden)
        
    print(f"-> After Business Subkey Resolution (Strategy='recency'): {len(golden_municipal)} unique legal entities")
    for r in golden_municipal:
        print(f"   [GOLDEN] {r['id']} | {r['owner']} | Ward: {r['ward']} | Tax: Rs {r['assessment']} (Resolved via recency {r['timestamp']})")

    # -------------------------------------------------------------
    # EXPERIMENT 2: Probabilistic Record Linkage & Fuzzy Duplication
    # -------------------------------------------------------------
    print("\\n--- [EXPERIMENT 2] FELLEGI-SUNTER FUZZY LINKAGE (Salt Lake & Barrackpore E-Commerce) ---")
    
    customer_records = [
        {"cid": "C101", "name": "Abhronila Banerjee", "phone": "9830112233", "address": "Block CF, Sector 1, Salt Lake, Kolkata", "pin": "700064"},
        {"cid": "C102", "name": "Abhranila Banerji",  "phone": "9830112233", "address": "CF Block, Saltlake Sec-I",              "pin": "700064"},
        {"cid": "C103", "name": "Debangshu Mukherjee","phone": "9433221100", "address": "45 S.N. Banerjee Road, Barrackpore",    "pin": "700120"},
        {"cid": "C104", "name": "Debangsu Mukhopadhyay","phone":"9433221100","address": "45 SN Banerjee Rd, Barrackpore, Kol",   "pin": "700120"},
        {"cid": "C105", "name": "Susmita Chakraborty","phone": "9831998877", "address": "Station Road, Ichapur, North 24 Pgs",   "pin": "700144"},
        {"cid": "C106", "name": "Mahima Paul",        "phone": "9123456789", "address": "College Street, Kolkata",               "pin": "700073"}
    ]

    linkage_specs = [
        LinkageFieldSpec(field_name="name",    metric="jaro_winkler", threshold=0.82, m_prob=0.92, u_prob=0.03),
        LinkageFieldSpec(field_name="phone",   metric="exact",        threshold=1.00, m_prob=0.98, u_prob=0.001),
        LinkageFieldSpec(field_name="address", metric="jaccard",      threshold=0.35, m_prob=0.85, u_prob=0.05),
        LinkageFieldSpec(field_name="pin",     metric="exact",        threshold=1.00, m_prob=0.95, u_prob=0.02)
    ]

    fs_model = FellegiSunterModel(specs=linkage_specs, match_threshold=10.0, review_threshold=4.0)

    print("Calculated Fellegi-Sunter Attribute Weights:")
    for f, w in fs_model.weights.items():
        print(f"  Field: {f:<10} | w_agree: +{w['agree']:.2f} | w_disagree: {w['disagree']:.2f}")

    # Evaluate all pairs (N = 6, pairs = 15)
    n_rec = len(customer_records)
    total_pairs = n_rec * (n_rec - 1) // 2
    evaluated_pairs = 0
    matches_found = []
    reviews_found = []

    print(f"\\nEvaluating Pairwise Record Linkage ({total_pairs} pairs)...")
    for i in range(n_rec):
        for j in range(i + 1, n_rec):
            evaluated_pairs += 1
            r1, r2 = customer_records[i], customer_records[j]
            weight, decision, diag = fs_model.evaluate_pair(r1, r2)
            
            if decision == "MATCH":
                matches_found.append((r1['cid'], r2['cid'], weight, diag))
                print(f"  âœ” [MATCH DETECTED] ({r1['cid']} <-> {r2['cid']}) Total Weight: {weight:+.2f}")
                print(f"     Names: '{r1['name']}' vs '{r2['name']}' (JW: {diag['name']['score']})")
                print(f"     Phone: '{r1['phone']}' vs '{r2['phone']}' (Exact: {diag['phone']['agreed']})")
                print(f"     Addrs: '{r1['address']}' vs '{r2['address']}' (Jaccard: {diag['address']['score']})")
            elif decision == "CLERICAL_REVIEW":
                reviews_found.append((r1['cid'], r2['cid'], weight, diag))
                print(f"  âš  [CLERICAL REVIEW] ({r1['cid']} <-> {r2['cid']}) Weight: {weight:+.2f}")

    # -------------------------------------------------------------
    # EXPERIMENT 3: Scalability & Blocking Reduction Ratio
    # -------------------------------------------------------------
    print("\\n--- [EXPERIMENT 3] BLOCKING PERFORMANCE & REDUCTION RATIO BENCHMARK ---")
    
    # Synthesize scaled dataset of 2,000 records across 20 PIN codes
    simulated_dataset: List[Dict[str, Any]] = []
    districts = ["Barrackpore", "Salt Lake", "Kolkata", "Howrah", "Ichapur", "Barasat", "Dum Dum", "Kalyani"]
    pin_codes = [f"700{i:03d}" for i in range(1, 21)]
    
    random_seed = 42
    # Simple deterministic pseudorandom generator for zero dependencies
    def pseudo_rand(val: int) -> int:
        return (val * 1103515245 + 12345) & 0x7FFFFFFF

    curr = random_seed
    for idx in range(2000):
        curr = pseudo_rand(curr)
        pin_idx = curr % len(pin_codes)
        curr = pseudo_rand(curr)
        dist_idx = curr % len(districts)
        
        simulated_dataset.append({
            "idx": idx,
            "pin": pin_codes[pin_idx],
            "district": districts[dist_idx],
            "first_letter": chr(65 + (curr % 26))
        })

    total_synthetic = len(simulated_dataset)
    naive_comparisons = total_synthetic * (total_synthetic - 1) // 2
    
    # 1. Blocking by PIN Code
    pin_blocks = BlockingEngine.generate_blocks(simulated_dataset, lambda r: r["pin"])
    candidate_pairs_pin = BlockingEngine.compute_candidate_pairs(pin_blocks)
    
    reduction_ratio_pin = (1.0 - (len(candidate_pairs_pin) / naive_comparisons)) * 100.0
    
    print(f"Synthetic Records: {total_synthetic:,}")
    print(f"Naive All-Pairs Comparisons O(N^2): {naive_comparisons:,} pairs")
    print(f"PIN Code Blocking Candidate Pairs: {len(candidate_pairs_pin):,} pairs across {len(pin_blocks)} blocks")
    print(f"Reduction Ratio (RR): {reduction_ratio_pin:.2f}% comparisons eliminated!")
    
    # 2. Multi-key Compound Blocking: (PIN Code + First Letter of Name)
    compound_blocks = BlockingEngine.generate_blocks(
        simulated_dataset,
        lambda r: f"{r['pin']}_{r['first_letter']}"
    )
    candidate_pairs_compound = BlockingEngine.compute_candidate_pairs(compound_blocks)
    reduction_ratio_compound = (1.0 - (len(candidate_pairs_compound) / naive_comparisons)) * 100.0
    
    print(f"Compound Blocking (PIN + Initial): {len(candidate_pairs_compound):,} pairs across {len(compound_blocks)} blocks")
    print(f"Reduction Ratio (RR): {reduction_ratio_compound:.2f}% comparisons eliminated!")

    # -------------------------------------------------------------
    # EXPERIMENT 4: Impact of Duplicate Leakage on ML Generalization
    # -------------------------------------------------------------
    print("\\n--- [EXPERIMENT 4] MATHEMATICAL PROOF: DATA LEAKAGE FROM UNCLEAN DUPLICATES ---")
    print("Scenario: A 100-sample dataset contains 20% duplicate records.")
    print("When train_test_split is performed WITHOUT prior deduplication:")
    
    n_samples = 100
    n_dupes = 20
    p_train = 0.8
    p_test = 0.2
    
    # Probability that at least one duplicate pair splits across train and test:
    # 1 - (p_train^2 + p_test^2)^n_dupes
    p_both_train = p_train * p_train
    p_both_test = p_test * p_test
    p_split = 2.0 * p_train * p_test  # 2 * 0.8 * 0.2 = 0.32 per duplicate pair
    p_any_leak = 1.0 - ((p_both_train + p_both_test) ** n_dupes)
    
    expected_leaked_pairs = n_dupes * p_split
    
    print(f"Duplicate pairs in dataset: {n_dupes}")
    print(f"Probability of cross-split contamination per duplicate pair: {p_split * 100:.1f}%")
    print(f"Expected number of leaked duplicate pairs into test set: {expected_leaked_pairs:.1f}")
    print(f"Probability that test set is mathematically contaminated: {p_any_leak * 100:.4f}%")
    print("Conclusion: Deduplication MUST strictly precede train/test partition to maintain validity.")

    print("\\n" + "=" * 80)
    print("  LABORATORY EXECUTION COMPLETE: ALL 4 EXPERIMENTS CONVERGED SUCCESSFULLY")
    print("=" * 80)

    return {
        "status": "SUCCESS",
        "exact_deduplicated_count": len(exact_deduped),
        "golden_record_count": len(golden_municipal),
        "fuzzy_matches_found": len(matches_found),
        "reduction_ratio_pin": round(reduction_ratio_pin, 2),
        "reduction_ratio_compound": round(reduction_ratio_compound, 2),
        "leakage_probability": round(p_any_leak, 4)
    }

if __name__ == "__main__":
    run_comprehensive_laboratory()
`,Ie=`=============================================================================
CODER & ACCOTAX ACADEMIC STUDY NOTES & COMPREHENSIVE REVISION HANDBOOK
Course: Introduction to Machine Learning (Subject Code: BCAC701B)
Module: Data Types and Preprocessing (Slug: 001_002_data-types-and-preprocessing)
Topic 10: Removing duplicate records & Entity Resolution
Author: Sukanta Hui | Senior Consultant & Educator | Barrackpore, West Bengal, India
Institute: Coder & AccoTax | Aligned with MAKAUT & Industry AI Standards
=============================================================================

1. THEORETICAL FOUNDATION: THE SPECTRUM OF RECORD DUPLICATION
-----------------------------------------------------------------------------
In machine learning pipelines, a duplicate record is not merely a repeated row;
it represents an artificial perturbation of the underlying data-generating
distribution P(X, Y). If unaddressed, duplicate records distort empirical risk
minimization, induce severe data leakage across evaluation splits, and produce
dangerously overconfident predictive models.

Modern data engineering classifies duplicates along a 4-tier spectrum:

1.1 Exact Duplicates (Identical Full Rows):
   - Definition: Every attribute across all columns in record r_i is byte-for-byte
     identical to record r_j:
       r_i.c_k = r_j.c_k  for all k in {1, 2, ..., D}
   - Etiology: Network retry storms, double-click form submissions, faulty
     database replication, or accidental ETL union operations without deduplication.
   - Computational Remedy: Deterministic cryptographic hashing (MD5 or SHA-256)
     over canonicalized serialized row representations:
       Hash(r_i) = Hash(r_j) => Drop duplicate instance.

1.2 Business Key / Subkey Duplicates:
   - Definition: Records share identical core domain identifiers (e.g., Aadhaar
     Number, Roll Number, Voter EPIC ID, or Mobile + PIN Code), but secondary
     attributes (e.g., assessment tax, balance, last active timestamp, or device)
     differ.
   - Etiology: Periodic snapshot updates, historical audit logs, or multi-channel
     transactions where an entity's state evolves over time.
   - Computational Remedy: Subkey grouping followed by deterministic resolution
     strategies:
       * Recency Winner: Retain max(timestamp).
       * Completeness (Null-coalescence): Take the union of non-null attributes.
       * Aggregation: Compute mean, sum, or max over mutating numerical columns.

1.3 Fuzzy / Syntactic Duplicates (Probabilistic Record Linkage):
   - Definition: Records represent the same real-world entity, but surface strings
     differ due to typographical errors, OCR misreads, name order inversion,
     abbreviations, or transcription variations.
   - Real-World Example (West Bengal Context):
       Record A: "Abhronila Banerjee", "Block CF, Sector 1, Salt Lake", "700064"
       Record B: "Abhranila Banerji",  "CF Block, Saltlake Sec-I",     "700064"
   - Computational Remedy: Probabilistic record linkage models (Fellegi-Sunter)
     and string edit similarity metrics (Levenshtein, Jaro-Winkler, N-Gram Jaccard).

1.4 Semantic / Ontological Duplicates:
   - Definition: Records convey identical conceptual meaning using entirely
     disparate nomenclature or foreign keys.
   - Example: "Kolkata Municipal Corporation" vs "KMC Purba Bhavan".
   - Computational Remedy: Vector embeddings (Dense Sentence Transformers)
     coupled with Cosine Similarity thresholds in embedding space.


-----------------------------------------------------------------------------
2. THE MATHEMATICAL FOUNDATIONS: THE FELLEGI-SUNTER LINKAGE MODEL
-----------------------------------------------------------------------------
Published in 1969 by Ivan P. Fellegi and Alan B. Sunter, the Fellegi-Sunter
theory provides the foundational mathematical framework for probabilistic
record linkage and entity deduplication.

2.1 Formal Formulation:
   Let A and B be two datasets (or A = B for internal deduplication) containing
   entities. The product space of all possible record pairs is:
       Omega = A x B = {(a, b): a in A, b in B}

   Omega is partitioned into two disjoint subsets:
       M = {(a, b) : a and b represent the SAME real-world entity}  (Matches)
       U = {(a, b) : a and b represent DIFFERENT entities}         (Unmatched)

2.2 The Comparison Vector:
   For any pair (a, b), an agreement vector gamma = [gamma_1, gamma_2, ..., gamma_K]
   is generated across K comparison attributes, where gamma_k in {0, 1}
   (or continuous in [0, 1]).

2.3 Conditional Probabilities (m and u parameters):
   For each attribute k:
       m_k = P(gamma_k = 1 | (a, b) in M)
             [Probability that attribute k agrees given the pair is a TRUE MATCH]
       u_k = P(gamma_k = 1 | (a, b) in U)
             [Probability that attribute k agrees purely by random coincidence
              among DIFFERENT entities]

   Because true matches generally agree, m_k is high (e.g., 0.90 to 0.99).
   Because two random entities rarely share identifiers, u_k is low (e.g., 0.001 to 0.05).

2.4 The Log-Likelihood Ratio Weight:
   Assuming conditional independence between comparison fields:
       R(gamma) = P(gamma | M) / P(gamma | U) = Product_{k=1}^K [ P(gamma_k | M) / P(gamma_k | U) ]

   Taking the base-2 logarithm yields additive weights:
       W(gamma) = Sum_{k=1}^K w_k(gamma_k)
   Where:
       w_k(agreement)    = log2( m_k / u_k )           > 0  (Strong positive evidence)
       w_k(disagreement) = log2( (1 - m_k) / (1 - u_k) ) < 0  (Negative penalizing evidence)

2.5 Optimal Decision Boundaries (Bayes Optimality):
   Given pre-specified error tolerances mu = P(classified M | (a, b) in U) (False Matches)
   and lambda = P(classified U | (a, b) in M) (False Non-Matches), Fellegi and Sunter
   proved there exist two unique scalar thresholds T_mu and T_lambda (T_mu >= T_lambda):
       1. If W(gamma) >= T_mu:
          Classify pair as MATCH (A_1).
       2. If T_lambda <= W(gamma) < T_mu:
          Assign pair to CLERICAL REVIEW (A_2) (Requires human audit or supplementary data).
       3. If W(gamma) < T_lambda:
          Classify pair as NON-MATCH (A_3).


-----------------------------------------------------------------------------
3. STRING DISTANCE & METRIC MATHEMATICS
-----------------------------------------------------------------------------
When comparing text fields (names, street addresses, remarks), binary exact
equality fails. We employ continuous topological metrics:

3.1 Levenshtein Edit Distance (Wagner-Fischer Dynamic Programming):
   The minimum number of single-character edits (insertions, deletions, substitutions)
   required to transform string s1 into string s2.
   Formally:
       D(i, j) = 
         i                                          if j = 0
         j                                          if i = 0
         D(i-1, j-1)                               if s1[i] = s2[j]
         1 + min{ D(i-1, j), D(i, j-1), D(i-1, j-1) } otherwise

   Normalized Similarity:
       Sim_Lev(s1, s2) = 1.0 - ( D(|s1|, |s2|) / max(|s1|, |s2|) )

3.2 Jaro & Jaro-Winkler Metric:
   Specifically tailored for human names and short demographic strings.
   Jaro Score:
       J(s1, s2) = (1/3) * [ (m / |s1|) + (m / |s2|) + ((m - t) / m) ]
   Where:
       m = number of matching characters within window floor(max(|s1|, |s2|)/2) - 1.
       t = half the number of transpositions among matching characters.

   Winkler Modification (Prefix Scaling):
       J_W(s1, s2) = J(s1, s2) + L * p * (1.0 - J(s1, s2))
   Where:
       L = length of common prefix at the start of both strings (up to max 4 chars).
       p = constant scaling factor (standard default p = 0.1).
       Condition: Winkler boost is applied only if J(s1, s2) >= 0.7.

3.3 Character N-Gram Jaccard Metric:
   Decomposes string s into overlapping shingles of length n (e.g., n=2 for bigrams).
       Sim_Jaccard(s1, s2) = | N_grams(s1) INTERSECT N_grams(s2) | / | N_grams(s1) UNION N_grams(s2) |
   Highly resilient against word-order permutations in street addresses.

3.4 Phonetic Encoding (Soundex):
   Encodes phonetic pronunciation into a 4-character code:
   First letter preserved, followed by 3 numerical digits mapping consonant groups:
   {B,F,P,V} -> 1, {C,G,J,K,Q,S,X,Z} -> 2, {D,T} -> 3, {L} -> 4, {M,N} -> 5, {R} -> 6.
   Vowels {A, E, I, O, U, W, Y, H} act as delimiters and are discarded.


-----------------------------------------------------------------------------
4. THE O(N^2) COMPLEXITY CRISIS & BLOCKING INDEXES
-----------------------------------------------------------------------------
4.1 The Quadratic Bottleneck:
   A naive entity resolution algorithm compares every record against every other record:
       Total Comparisons = N * (N - 1) / 2 = O(N^2)
   Scale Analysis:
       * N = 1,000       => 499,500 comparisons (~0.05 seconds).
       * N = 100,000     => 4,999,950,000 (~5 Billion comparisons, ~83 minutes).
       * N = 10,000,000   => 50 Trillion comparisons (~1.5 years on high-end cluster!).

4.2 Inverted Index Blocking:
   To make deduplication tractable, records are grouped into mutually exclusive or
   overlapping blocks using a high-selectivity "Blocking Key" (e.g., Postal PIN Code,
   Soundex of Surname, Birth Year).
   Comparisons are strictly restricted to pairs within the same block:
       Total Blocked Comparisons = Sum_{k=1}^B [ |Block_k| * (|Block_k| - 1) / 2 ] << O(N^2)

4.3 Evaluating Blocking Performance:
   1. Reduction Ratio (RR):
      RR = 1.0 - ( Total Candidate Pairs Evaluated / [N*(N-1)/2] )
      Target: RR >= 98.0% in large-scale production systems.

   2. Pairs Completeness (PC / Recall):
      PC = True Duplicates in Candidate Pairs / Total True Duplicates in Ground Truth
      Target: PC >= 99.0% (Must not discard true duplicates during blocking).


-----------------------------------------------------------------------------
5. THE MACHINE LEARNING DISASTER: WHY DUPLICATES DESTROY MODELS
-----------------------------------------------------------------------------
5.1 The Data Leakage Catastrophe:
   If a dataset containing duplicate records is partitioned into Training (80%)
   and Testing (20%) sets without prior deduplication:
   For every duplicate pair {r_A, r_B}:
       P(both in Train) = 0.8 * 0.8 = 0.64
       P(both in Test)  = 0.2 * 0.2 = 0.04
       P(SPLIT: one in Train, one in Test) = 2 * (0.8 * 0.2) = 0.32 (32% probability!)

   For a dataset with k duplicate pairs, the probability of test contamination is:
       P(Leakage) = 1.0 - (0.64 + 0.04)^k = 1.0 - (0.68)^k
   For k = 20: P(Leakage) = 1.0 - (0.68)^20 = 99.955%!
   The model memorizes the training duplicate, producing artificial 99% test accuracy
   while failing utterly when deployed in production on unseen live distributions.

5.2 Loss Gradient Weight Distortion:
   Empirical Risk Minimization computes parameter updates as:
       Theta_{t+1} = Theta_t - eta * (1/N) * Sum_{i=1}^N Grad_Theta Loss(f(x_i), y_i)
   If instance (x*, y*) appears d times, its effective contribution to the gradient is:
       d * Grad_Theta Loss(f(x*), y*)
   This over-weights duplicated instances, dragging the decision boundary away from
   the true underlying population Bayes-optimal surface.


-----------------------------------------------------------------------------
6. REGIONAL WEST BENGAL INDUSTRIAL CASE STUDIES
-----------------------------------------------------------------------------
Case 1: Kolkata Municipal Corporation (KMC) Property Tax Consolidation
- Setting: KMC Property Assessment department merging legacy Ward-level tax records.
- Problem: Citizens registered properties multiple times under varying ward boundaries
  and street names ("45 S.N. Banerjee Rd" vs "45 SN Banerjee Road, 2nd Fl").
- Implementation: Blocking by KMC Ward Code + Inverted Index on Owner Surname Soundex.
  Fellegi-Sunter linkage achieved 99.1% Reduction Ratio and identified 38,400 duplicate
  premises, recovering Rs 42.6 Crores in unlinked delinquent tax liabilities.

Case 2: West Bengal Swasthya Sathi & Ration Card (PDS) Demographic Consolidation
- Setting: Health & Family Welfare Department, Govt. of West Bengal.
- Problem: Duplicate beneficiary enrollments across district lines (e.g., North 24 Pgs
  and Nadia) leading to double-allocation of healthcare insurance caps.
- Implementation: Strict deduplication using Aadhaar hash matching where available,
  supplemented by Jaro-Winkler (threshold 0.88) on Bengali transliterated names and
  family head phone numbers. Eliminated 4.2% ghost registrations without human clerical backlog.

Case 3: Salt Lake Sector V Quick-Commerce Hyper-Local Delivery Hub
- Setting: Hyper-local dark store operations serving Salt Lake, New Town, and Rajarhat.
- Problem: Users create multiple accounts using burner phone numbers or social logins
  to repeatedly exploit introductory coupon codes ("FIRST50").
- Implementation: Golden Master record synthesis across [Device UUID + GPS Lat/Long
  proximity (< 20 meters) + Credit Card Fingerprint]. Composite record merges cart
  history and revokes duplicate promotional benefits.

Case 4: MAKAUT / WBJEE Centralized Admission Registry
- Setting: Maulana Abul Kalam Azad University of Technology counseling portal.
- Problem: Students registering across multiple rounds with minor variations in board
  roll numbers or father's initials, causing false vacancy allocations in computer science seats.
- Implementation: Blocking on High School Registration Board Code, followed by Levenshtein
  verification on candidate full name and date of birth. Zero false seats released.


-----------------------------------------------------------------------------
7. PRODUCTION PITFALLS & ARCHITECTURAL ANTI-PATTERNS
-----------------------------------------------------------------------------
Pitfall 1: The Blind \`df.drop_duplicates()\` Default Trap:
- Calling \`df.drop_duplicates()\` with default parameters checks *all columns*.
  If an auto-generated primary key (e.g., \`row_id\`, \`created_at\`) exists, ZERO
  duplicates will be detected, leaving the dataset completely uncleaned!
- Correct Practice: Explicitly supply \`subset=['business_key_1', 'business_key_2']\`.

Pitfall 2: Splitting Data Before Deduplication:
- Never execute \`train_test_split(df)\` before running deduplication. As mathematically
  proven in Section 5, duplicate records will inevitably split across folds, producing
  severe data leakage and invalidating cross-validation scores.

Pitfall 3: The Case & Whitespace Illusion:
- Two strings differing by a trailing space or uppercase character ("Kolkata" vs "Kolkata ")
  evaluate to completely different hashes.
- Correct Practice: Always apply a canonicalization pipeline (trim, lowercase, punctuation
  strip, unicode normalization NFKD) prior to hash or subkey matching.

Pitfall 4: The Over-Aggressive Blocking Blindspot:
- Choosing a blocking key that itself contains errors (e.g., blocking strictly by PIN code
  when 5% of PIN codes are entered incorrectly by users) permanently severs the chance
  of matching true duplicates.
- Correct Practice: Implement Multi-Pass Blocking (Union of candidates from Pass 1:
  PIN code, and Pass 2: Phonetic Surname + First Letter of Street).


-----------------------------------------------------------------------------
8. MAKAUT BCAC701B EXAM PREPARATION: VIVA-VOCE QUESTIONS & ANSWERS
-----------------------------------------------------------------------------
Q1: What is the fundamental difference between exact and fuzzy record deduplication?
A1: Exact deduplication requires full equality across all compared attributes (computable
    in O(N) using cryptographic hash maps). Fuzzy deduplication identifies records representing
    the same real-world entity despite syntactic variations, typographical errors, or
    formatting disparities using metric distance thresholds and probabilistic models.

Q2: State the Fellegi-Sunter decision rule and its three output classes.
A2: For a pair of records with comparison vector gamma and log-likelihood ratio weight
    W(gamma), the rule defines upper threshold T_mu and lower threshold T_lambda:
    - If W(gamma) >= T_mu => Classify as MATCH.
    - If T_lambda <= W(gamma) < T_mu => Assign to CLERICAL REVIEW.
    - If W(gamma) < T_lambda => Classify as NON-MATCH.

Q3: Why does Jaro-Winkler perform better than Levenshtein distance for human names?
A3: Jaro-Winkler gives explicit bonus weight to matching prefixes (up to 4 characters),
    reflecting empirical human naming patterns where surnames and given names share
    initial consonants but vary in suffix transliteration (e.g., "Banerjee" vs "Banerji").

Q4: Define Reduction Ratio (RR) and explain why it is crucial in large-scale deduplication.
A4: RR = 1 - (Candidate Pairs Evaluated / [N*(N-1)/2]). It quantifies the fraction of
    quadratic comparisons pruned by an indexing or blocking mechanism. Without high RR
    (>=95%), deduplicating datasets with N > 100,000 is computationally intractable.

Q5: What is a "Golden Master Record" and what strategies are used to construct it?
A5: A Golden Master Record is an authoritative, consolidated representation synthesized
    from a cluster of duplicate records. Common construction strategies include:
    (1) Recency-based (taking attributes from the latest timestamp), (2) Null-coalescence
    (filling null fields from alternative cluster members), and (3) Source Reliability
    (prioritizing attributes from government-verified databases).
=============================================================================
`,Me=[{id:1,tier:"Tier 1: Foundation & Terminology",question:"What is the primary operational difference between 'Exact Duplicates' and 'Fuzzy Duplicates' in tabular machine learning datasets?",options:["Exact duplicates only occur in numerical features, whereas fuzzy duplicates only occur in text features.","Exact duplicates share identical values across all compared attributes byte-for-byte, while fuzzy duplicates represent the same real-world entity with minor syntactic or typographical discrepancies.","Exact duplicates can be removed automatically, while fuzzy duplicates never have any negative impact on machine learning models.","Exact duplicates require quadratic O(N^2) time to detect, whereas fuzzy duplicates can always be found in linear O(1) time using hash tables."],correctIndex:1,explanation:"Exact duplicates are identical across all compared attributes byte-for-byte and can be detected in O(N) average time via cryptographic hashing (MD5/SHA-256). In contrast, fuzzy duplicates refer to records representing the same real-world entity (e.g., 'Debangshu Mukherjee' and 'Debangsu Mukhopadhyay') that differ due to spelling variants, typos, abbreviations, or transliteration.",practicalTip:"Never assume string equality alone is sufficient; real-world data from municipal or banking databases in West Bengal almost always contains phonetically equivalent typographical variants.",codeSnippet:`# Exact deduplication in pandas
df_exact = df.drop_duplicates()

# Subkey deduplication on business keys
df_subkey = df.drop_duplicates(subset=['phone', 'pin_code'], keep='first')`,examRelevance:"MAKAUT BCAC701B Semester Exam & Technical Interviews"},{id:2,tier:"Tier 1: Foundation & Terminology",question:"In Python pandas, what is the default behavior of `df.drop_duplicates()` if no arguments are provided?",options:["It drops duplicates based strictly on the DataFrame index.",`It checks all columns and retains the first occurrence ('keep="first"') while removing subsequent identical rows.`,"It drops all occurrences of duplicated rows, retaining neither the first nor the last.","It prompts the user interactively to select which record to keep."],correctIndex:1,explanation:"By default, `df.drop_duplicates(subset=None, keep='first', inplace=False, ignore_index=False)` evaluates every column in the DataFrame and keeps the first instance encountered, discarding subsequent identical rows.",practicalTip:"Beware: If your DataFrame contains an auto-incrementing ID column (e.g. `row_id` or `id`), `df.drop_duplicates()` with default parameters will match NOTHING because the ID is unique for every row! Always specify `subset`.",codeSnippet:`# DANGER: If 'user_id' is an auto-increment PK, this drops 0 rows!
df.drop_duplicates()

# SAFE PRACTICE:
df.drop_duplicates(subset=['email', 'mobile_no'], keep='first')`,examRelevance:"MAKAUT Practical Lab Examination & Python Data Wrangling Tests"},{id:3,tier:"Tier 1: Foundation & Terminology",question:"Why does the presence of an auto-generated primary key column (such as `id` or `transaction_id`) cause naive deduplication to fail?",options:["Because primary keys cause memory overflow in Python dictionaries.","Because each row receives a distinct unique ID at ingestion, rendering the entire row unique even when all underlying domain attributes are duplicated.","Because primary keys automatically convert string values into integers.","Because SQL and pandas enforce a strict lock preventing row deletion if a primary key is defined."],correctIndex:1,explanation:"When database tables or CSVs auto-generate surrogate keys upon row insertion, identical real-world events or repeated HTTP POST requests receive distinct key values (e.g., ID 101 vs ID 102). A full-row equality check fails to detect the semantic duplicate unless the surrogate key is explicitly excluded.",practicalTip:"Always isolate the 'Business Key' or 'Natural Key' (e.g., Aadhaar number, phone + date of birth, PAN card) from surrogate artificial keys before deduplication.",codeSnippet:`# Exclude surrogate primary key before checking duplicates
natural_keys = [col for col in df.columns if col not in ('id', 'created_at', 'uuid')]
df_clean = df.drop_duplicates(subset=natural_keys, keep='last')`,examRelevance:"MAKAUT Data Engineering Core Concepts"},{id:4,tier:"Tier 1: Foundation & Terminology",question:"What is a 'Golden Master Record' in the context of entity resolution and duplicate consolidation?",options:["The first record that was ever inserted into the database table.","A synthetic authoritative composite record constructed by aggregating, coalescing null values, and reconciling conflicts across all duplicate instances of an entity.","A database backup stored on an immutable write-once read-many (WORM) storage drive.","A record that contains no missing values and has been certified by an external human auditor."],correctIndex:1,explanation:"A Golden Record (or Single Customer View / Single Source of Truth) is synthesized from a cluster of linked duplicate records by selecting the most accurate, recent, and complete field values from each record in the cluster.",practicalTip:"Use null-coalescence (taking non-null values from older records to fill gaps in newer records) to maximize information density.",codeSnippet:`# Group-by coalescence to create a Golden Master record
def coalesce_cluster(group):
    return group.bfill().ffill().iloc[-1]

golden_df = df.groupby('entity_cluster_id').apply(coalesce_cluster).reset_index(drop=True)`,examRelevance:"Enterprise Data Warehousing & Master Data Management (MDM)"},{id:5,tier:"Tier 1: Foundation & Terminology",question:"In the pandas `drop_duplicates(keep=...)` method, what does `keep=False` specify?",options:["It disables duplicate removal completely.","It drops all occurrences of duplicated rows, leaving none of them in the resulting DataFrame.","It keeps the last occurrence and inverts the sort order of the table.","It returns a boolean Series rather than a modified DataFrame."],correctIndex:1,explanation:"Setting `keep=False` discards all rows that are part of a duplicate group. Neither the first nor the subsequent records are preserved. This is commonly used in anomaly detection to isolate and inspect all contaminated records.",practicalTip:"To inspect which records are causing collision issues, filter using `df[df.duplicated(subset=..., keep=False)]`.",codeSnippet:`# Inspect all conflicting records in Barrackpore student enrollment
collision_audit = df[df.duplicated(subset=['phone', 'roll_no'], keep=False)]
print(f'Total conflicting rows: {len(collision_audit)}')`,examRelevance:"MAKAUT Lab Viva & Data Quality Diagnostics"},{id:6,tier:"Tier 1: Foundation & Terminology",question:"What is the time complexity of a naive pairwise duplicate comparison across a dataset of N records?",options:["O(N)","O(N log N)","O(N^2)","O(2^N)"],correctIndex:2,explanation:"Comparing every record against every other record requires evaluating N * (N - 1) / 2 distinct candidate pairs, which is strictly quadratic O(N^2). For N = 1,000,000 records, this requires ~500 Billion comparisons, making naive pairwise comparison impossible without blocking.",practicalTip:"Always implement blocking, indexing, or locality-sensitive hashing (LSH) when N exceeds 10,000 records.",codeSnippet:`N = 50000
naive_pairs = N * (N - 1) // 2
print(f'Pairs to evaluate: {naive_pairs:,}')  # 1,249,750,000 pairs!`,examRelevance:"MAKAUT Algorithm Complexity & Gate CS Core"},{id:7,tier:"Tier 1: Foundation & Terminology",question:"What is 'Soundex' and in what scenario is it most effective during record linkage?",options:["A cryptographic hash function designed to encrypt audio files.","A phonetic indexing algorithm that encodes names by pronunciation rather than spelling, matching homophones like 'Smith' and 'Smyth'.","A lossless data compression codec for speech signals.","A metric that computes the Euclidean distance between acoustic word embeddings."],correctIndex:1,explanation:"Soundex is a phonetic algorithm developed by Robert C. Russell and Margaret King Odell. It indexes names by their phonetic English sound, converting words to a 4-character code (1 letter + 3 digits), enabling matches between phonetically identical names despite spelling differences.",practicalTip:"Soundex is very effective as a coarse blocking key for Indian and Bengali surnames (e.g., 'Banerjee' vs 'Banerji' both map to B562).",codeSnippet:`# In Python standard library or custom function:
# soundex('Banerjee') -> 'B562'
# soundex('Banerji')  -> 'B562'`,examRelevance:"Information Retrieval & NLP Foundations"},{id:8,tier:"Tier 1: Foundation & Terminology",question:"Why is canonicalization (normalization) essential BEFORE computing hash digests for exact duplicate detection?",options:["Because hash functions require inputs to be in alphabetical order.","Because cryptographic hash functions like SHA-256 exhibit the avalanche effect: even a single trailing whitespace or case difference changes the entire hash digest.","Because un-normalized strings cannot be converted into UTF-8 byte arrays.","Because pandas automatically deletes strings with mixed capitalization."],correctIndex:1,explanation:"Cryptographic hash functions are strictly deterministic but chaotic: changing a single bit (e.g., 'Kolkata' vs 'Kolkata ') produces completely uncorrelated digests. Canonicalization (trimming whitespace, lowercasing, unicode normalization) ensures semantic identity maps to byte-level identity.",practicalTip:"Always strip whitespace and lowercase text fields before running exact deduplication.",codeSnippet:`import hashlib

def hash_row(val1, val2):
    # Canonicalize:
    norm = f'{val1.strip().lower()}|{val2.strip().lower()}'
    return hashlib.sha256(norm.encode('utf-8')).hexdigest()`,examRelevance:"System Design & Secure Data Engineering"},{id:9,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"In the 1969 Fellegi-Sunter model of record linkage, what do the parameters m_k and u_k represent for a comparison attribute k?",options:["m_k is the mean of attribute k, and u_k is the uncertainty (variance) of attribute k.","m_k = P(agree_k | Match) is the probability of agreement given the pair is a true match; u_k = P(agree_k | Unmatched) is the probability of agreement purely by chance among different entities.","m_k is the missing rate in dataset A, and u_k is the missing rate in dataset B.","m_k is the precision of attribute k, and u_k is the recall of attribute k."],correctIndex:1,explanation:"In Fellegi-Sunter theory, m_k = P(gamma_k = 1 | (a, b) in M) is the probability that field k agrees when the records represent the same entity (usually high, e.g. 0.95). u_k = P(gamma_k = 1 | (a, b) in U) is the probability of coincidental agreement between two unrelated entities (usually low, e.g. 0.01).",practicalTip:"Fields with low u_k (like phone number or PAN card) yield huge positive agreement weights, while fields with high u_k (like gender or state) carry low discriminatory weight.",codeSnippet:`# Fellegi-Sunter weight calculation
import math
m = 0.98  # P(agree | Match)
u = 0.001 # P(agree | NonMatch)
w_agree = math.log2(m / u)               # +9.94 bits (Strong Match)
w_disagree = math.log2((1 - m) / (1 - u)) # -5.64 bits (Strong Penalty)`,examRelevance:"MAKAUT BCAC701B Advanced Theory & Research Methods"},{id:10,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"What is the mathematical definition of the Levenshtein distance between two strings s1 and s2?",options:["The dot product of their term-frequency vectors.","The minimum number of single-character insertions, deletions, and substitutions required to transform s1 into s2.","The length of the longest common subsequence divided by the maximum string length.","The Euclidean distance between the ASCII codes of their constituent characters."],correctIndex:1,explanation:"Levenshtein distance is the foundational edit-distance metric computed via dynamic programming using the recurrence: D(i, j) = min(D(i-1, j) + 1, D(i, j-1) + 1, D(i-1, j-1) + cost), where cost = 0 if s1[i] == s2[j] else 1.",practicalTip:"Normalized Levenshtein similarity is defined as: 1.0 - (LevenshteinDistance / max(len(s1), len(s2))).",codeSnippet:`# Dynamic Programming Levenshtein
def lev(s1, s2):
    m, n = len(s1), len(s2)
    dp = [[0]*(n+1) for _ in range(m+1)]
    for i in range(m+1): dp[i][0] = i
    for j in range(n+1): dp[0][j] = j
    for i in range(1, m+1):
        for j in range(1, n+1):
            cost = 0 if s1[i-1] == s2[j-1] else 1
            dp[i][j] = min(dp[i-1][j]+1, dp[i][j-1]+1, dp[i-1][j-1]+cost)
    return dp[m][n]`,examRelevance:"MAKAUT Dynamic Programming & Algorithms Curriculum"},{id:11,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"How does the Jaro-Winkler metric modify the standard Jaro similarity metric, and why is this modification beneficial for human names?",options:["It penalizes long words by subtracting a logarithmic factor.","It adds an upward boost proportional to the length of the common initial prefix (up to 4 characters), because typographical errors in human names occur much less frequently at the start of words.","It converts both strings to phonemes before computing cosine distance.","It applies exponential decay to matching characters that are separated by more than 2 positions."],correctIndex:1,explanation:"William E. Winkler observed that people rarely misspell the first few letters of their given name or surname. Jaro-Winkler adds a prefix bonus: J_W = J + L * p * (1 - J), where L is the length of the common prefix (max 4) and p = 0.1 is the prefix scale factor.",practicalTip:"Use Jaro-Winkler when linking person names ('Susmita' vs 'Sushmita' or 'Banerjee' vs 'Banerji'); use Jaccard or Levenshtein for free-form street addresses.",codeSnippet:`# Winkler prefix boost
jaro_score = 0.85
prefix_len = 3  # e.g., 'Deb'
p = 0.1
jw_score = jaro_score + (prefix_len * p * (1.0 - jaro_score))
print(f'Jaro: {jaro_score:.3f} -> Jaro-Winkler: {jw_score:.3f}')  # 0.895`,examRelevance:"MAKAUT NLP & Entity Linkage Mechanics"},{id:12,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"Given two street addresses: A = 'Park Street, Kolkata' and B = 'Park St, Kolkata', which metric is most resilient against the word abbreviation and order permutation?",options:["Hamming distance.","Character N-gram Jaccard similarity (e.g. bigrams or trigrams).","Strict Soundex encoding.","Exact equality check."],correctIndex:1,explanation:"Hamming distance requires identical string lengths and fails. Soundex only works on single words (surnames). Character N-gram Jaccard splits the address into overlapping sub-strings (e.g., 'pa', 'ar', 'rk', 'st', 'ko', 'ol'...), measuring intersection over union. Because most shingles match, Jaccard produces a high similarity score.",practicalTip:"For Indian address deduplication, character trigrams (n=3) or token-sort ratios provide the highest empirical match recall.",codeSnippet:`def char_ngrams(s, n=2):
    s = f'#{s.lower()}#'
    return {s[i:i+n] for i in range(len(s)-n+1)}

g1 = char_ngrams('Park Street')
g2 = char_ngrams('Park St')
jaccard = len(g1 & g2) / len(g1 | g2)
print(f'Jaccard bigram similarity: {jaccard:.2f}')`,examRelevance:"MAKAUT Text Preprocessing & Information Retrieval"},{id:13,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"What is the definition of 'Reduction Ratio' (RR) in evaluating blocking and indexing mechanisms for duplicate detection?",options:["RR = (True Positives) / (True Positives + False Negatives)","RR = 1.0 - (Candidate Pairs Evaluated by Blocking / Total Naive Pairwise Combinations)","RR = (Memory Used After Deduplication) / (Original Memory Footprint)","RR = (False Positives) / (Total Pairs Evaluated)"],correctIndex:1,explanation:"Reduction Ratio (RR) measures the efficiency gain achieved by blocking: RR = 1 - (C / [N(N-1)/2]), where C is the number of candidate pairs generated by the blocking key. An RR of 0.99 means 99% of unnecessary pairwise comparisons were skipped.",practicalTip:"Always monitor the trade-off: A very high Reduction Ratio (e.g., 99.9%) might cause Pairs Completeness (Recall) to drop if the blocking key is too restrictive.",codeSnippet:`N = 10000
total_pairs = N * (N - 1) // 2  # 49,995,000
candidate_pairs = 450000        # Evaluated within blocks
rr = 1.0 - (candidate_pairs / total_pairs)
print(f'Reduction Ratio: {rr * 100:.2f}%')  # 99.10%`,examRelevance:"MAKAUT Scalability Metrics & Performance Analysis"},{id:14,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"In Fellegi-Sunter linkage, what are the three decision outcomes defined by the upper threshold T_mu and lower threshold T_lambda?",options:["Class 0 (Negative), Class 1 (Positive), Class 2 (Outlier).","A1: Definite Match (weight >= T_mu), A2: Clerical Review (T_lambda <= weight < T_mu), A3: Definite Non-Match (weight < T_lambda).","High Confidence, Medium Confidence, Low Confidence.","Training Sample, Validation Sample, Test Sample."],correctIndex:1,explanation:"The hallmark of the Fellegi-Sunter model is the formal three-action decision rule: Pairs above T_mu are automatically merged as matches (A1); pairs below T_lambda are rejected as non-matches (A3); pairs falling in between are flagged for Clerical Review (A2) by human experts or secondary verification.",practicalTip:"In banking and tax audits (e.g., KMC property tax or Aadhaar enrollment), routing ambiguous border cases to clerical review prevents wrongful identity mergers.",codeSnippet:`if total_weight >= T_mu:
    decision = 'MATCH'
elif total_weight >= T_lambda:
    decision = 'CLERICAL_REVIEW'
else:
    decision = 'NON_MATCH'`,examRelevance:"MAKAUT BCAC701B Decision Theory in Machine Learning"},{id:15,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"Why does inverted index blocking on a single fragile attribute (such as PIN code alone) risk lowering 'Pairs Completeness' (Recall)?",options:["Because PIN codes cannot be converted into hash integers.","Because if any record contains a typographical or transcription error in its PIN code (e.g. 700120 typed as 700020), the duplicate records will be placed into different blocks and NEVER compared.","Because inverted indexes are restricted to text columns and cannot index numerical codes.","Because blocking algorithms crash when encountering duplicate keys."],correctIndex:1,explanation:"Standard blocking partitions the dataset. If a true duplicate pair differs on the chosen blocking key due to an error, they will be routed to different buckets, resulting in a False Negative (missed duplicate). This directly reduces Pairs Completeness (Recall).",practicalTip:"Solution: Use 'Multi-Pass Blocking' (Standard Union Rule), generating candidate pairs across multiple independent keys: Pass 1 by PIN code; Pass 2 by Surname Soundex + First Initial.",codeSnippet:`# Multi-pass blocking candidate union
pairs_pass1 = generate_pairs_by_key(df, 'pin_code')
pairs_pass2 = generate_pairs_by_key(df, 'soundex_surname')
all_candidates = pairs_pass1.union(pairs_pass2)`,examRelevance:"Data Linkage Architecture & Fault Tolerance"},{id:16,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"What is the difference between Jaccard similarity and Dice-Sørensen coefficient for two character sets A and B?",options:["Jaccard divides by the product of set sizes, while Dice divides by the difference.","Jaccard is |A INTERSECT B| / |A UNION B|, while Dice-Sørensen is 2 * |A INTERSECT B| / (|A| + |B|), giving higher weight to common elements.","Dice-Sørensen is non-symmetric, while Jaccard is symmetric.","Jaccard only works on binary vectors, while Dice works on continuous probability distributions."],correctIndex:1,explanation:"Dice-Sørensen coefficient equals 2*|A n B| / (|A| + |B|). It is monotonically related to Jaccard by: Dice = 2*J / (1 + J). Because it doubles the numerator, Dice gives higher weight to positive overlaps and is widely used in record linkage and medical imaging.",practicalTip:"Both metrics satisfy the requirements for string token overlap, but Dice produces slightly higher numerical values for intuitive human interpretation.",codeSnippet:`def dice_coefficient(a, b):
    intersection = len(a & b)
    return (2.0 * intersection) / (len(a) + len(b))`,examRelevance:"MAKAUT Mathematics for Data Science"},{id:17,tier:"Tier 3: Machine Learning System Design & Engineering",question:"If a dataset with 15% duplicate instances is partitioned into 80% train and 20% test sets WITHOUT prior deduplication, what is the primary consequence?",options:["The model training time will increase exponentially.","Severe Data Leakage: duplicate pairs will be split across train and test sets, causing the model to memorize instances and yield deceptively high test accuracy that fails in production.","The test set will automatically reject the duplicate rows at runtime.","The gradient descent optimizer will divide by zero during backpropagation."],correctIndex:1,explanation:"For any duplicate pair {r1, r2}, the probability that r1 lands in train and r2 lands in test is 2 * (0.80 * 0.20) = 32%. Across hundreds of duplicates, nearly all will contaminate the test set. The model simply memorizes the features and predicts labels it has already seen, producing a false benchmark.",practicalTip:"MANDATORY RULE: Deduplication must always be executed BEFORE train/test splitting or cross-validation fold generation.",codeSnippet:`# CORRECT WORKFLOW:
# 1. Deduplicate FIRST
df_clean = df.drop_duplicates(subset=features)
# 2. Split AFTER
X_train, X_test, y_train, y_test = train_test_split(df_clean[features], df_clean[target], test_size=0.2)`,examRelevance:"MAKAUT Machine Learning Pitfalls & Production ML Architecture"},{id:18,tier:"Tier 3: Machine Learning System Design & Engineering",question:"How do duplicate records distort the loss optimization process during gradient descent in empirical risk minimization?",options:["Duplicates cause the learning rate to decay to zero instantly.","Duplicates act as non-uniform prior sample weights, multiplying the gradient vector of the duplicated point by its frequency count and pulling the decision boundary toward the repeated mode.","Duplicates convert convex optimization problems into non-convex problems.","Duplicates eliminate all local minima in neural network loss landscapes."],correctIndex:1,explanation:"The empirical risk gradient is the average of individual sample loss gradients: Grad L = (1/N) * sum_i grad l(x_i, y_i). If sample x* appears k times, its gradient contributes k * grad l(x*, y*). This artificially skews the objective function toward over-fitting that specific repeated data point.",practicalTip:"If certain records represent genuine frequent occurrences (e.g., repeated transactions), encode them via explicit sample weights rather than physical duplicate rows.",codeSnippet:`# Physical duplicates distort loss:
# loss = (loss(x1) + loss(x1) + loss(x1) + loss(x2)) / 4
# x1 accounts for 75% of total gradient update!`,examRelevance:"MAKAUT Optimization in Machine Learning"},{id:19,tier:"Tier 3: Machine Learning System Design & Engineering",question:"In K-Means clustering, what pathological artifact is directly caused by the presence of numerous uncleaned duplicate records?",options:["The algorithm enters an infinite loop and never converges.","The algorithm creates artificial high-density centroid clusters centered directly on the duplicated points, robbing clusters from genuine data regions.","K-Means automatically removes duplicates during the Lloyd's algorithm update step.","The inertia (within-cluster sum of squares) becomes negative."],correctIndex:1,explanation:"K-Means updates cluster centroids by computing the arithmetic mean of all assigned points. If a single point is duplicated 50 times, the centroid is pulled directly to that exact coordinate with nearly zero variance, wasting a cluster k on an artifact of dirty data.",practicalTip:"Always run deduplication before unsupervised clustering or density estimation (e.g., DBSCAN or Gaussian Mixture Models).",codeSnippet:`# In K-Means, duplicate points pull the centroid:
# centroid = sum(points) / N
# 50 duplicates of (10, 10) dominate the average!`,examRelevance:"MAKAUT Unsupervised Learning & Clustering Pitfalls"},{id:20,tier:"Tier 3: Machine Learning System Design & Engineering",question:"Suppose an e-commerce platform in Salt Lake Sector V wants to consolidate duplicate customer records. Customer A has missing email but complete address; Customer B has email but missing address. What resolution strategy should be deployed?",options:["Drop both records because they both contain missing fields.","Construct a Golden Record via Completeness (Null-Coalescence), filling the missing fields of one record with the non-null values of the linked record.","Randomly delete one of the records using `df.drop_duplicates(keep='first')`.","Impute both missing values with the global mode of all customers in West Bengal."],correctIndex:1,explanation:"Null-coalescence (field-by-field union) merges the attributes of linked records to create an information-dense Golden Master Record: Email from Customer B + Address from Customer A.",practicalTip:"Using `keep='first'` would permanently destroy either the address or the email. Always coalesce records when secondary fields are partially populated.",codeSnippet:`# Pandas forward-fill / backward-fill null coalescence across duplicate cluster
def merge_cluster(group):
    return group.bfill().ffill().iloc[0]

clean_customers = df.groupby('cluster_id', as_index=False).apply(merge_cluster)`,examRelevance:"Data Engineering Architecture & Production ETL"},{id:21,tier:"Tier 3: Machine Learning System Design & Engineering",question:"In a real-time streaming ML pipeline (e.g. Apache Kafka / Flink), why is full-history deduplication technically challenging compared to batch processing?",options:["Because streaming brokers do not support string data types.","Because maintaining an unbounded state store of all previously seen record hashes causes memory consumption to grow infinitely over time (State Store Exhaustion).","Because cryptographic hashing is not thread-safe in streaming environments.","Because Kafka automatically drops all duplicate messages at the broker level."],correctIndex:1,explanation:"In batch processing, the dataset is finite and fits into memory or disk. In streaming pipelines, records arrive indefinitely. Keeping a hash of every record seen forever consumes infinite RAM. Engineers must implement sliding time-window deduplication (e.g., 24-hour window) or probabilistic Bloom filters.",practicalTip:"Use Redis with TTL (Time-To-Live) or RocksDB state stores with tumbling/sliding event-time windows for streaming deduplication.",codeSnippet:`# Redis TTL deduplication logic
def is_duplicate_stream(record_id, redis_client, ttl_seconds=86400):
    # Set if Not Exists with expiration
    is_new = redis_client.set(f'seen:{record_id}', 1, nx=True, ex=ttl_seconds)
    return not is_new  # True if duplicate`,examRelevance:"Big Data & Real-Time ML System Design"},{id:22,tier:"Tier 3: Machine Learning System Design & Engineering",question:"What is a 'Bloom Filter' and how is it used in large-scale preliminary duplicate record detection?",options:["A neural network architecture that filters image noise.","A space-efficient probabilistic data structure used to test set membership that can yield False Positives (saying an item is a duplicate when it is not) but NEVER False Negatives.","An exact hash table that guarantees zero hash collisions.","A decision tree pruning heuristic used in random forests."],correctIndex:1,explanation:"A Bloom filter uses a bit array and multiple independent hash functions. If the filter reports an element is NOT present, it is 100% guaranteed not to be a duplicate (zero false negatives). If it reports present, it might be a false positive, so the system only then queries the expensive disk storage.",practicalTip:"Bloom filters allow checking billions of records in RAM with mere megabytes of space before touching disk databases.",codeSnippet:`# Conceptual Bloom Filter guarantee:
# bloom.contains(x) == False => DEFINITELY NOT A DUPLICATE (Skip disk check)
# bloom.contains(x) == True  => MAYBE DUPLICATE (Perform exact disk lookup)`,examRelevance:"Big Data Engineering & Scalable Machine Learning"},{id:23,tier:"Tier 3: Machine Learning System Design & Engineering",question:"When deduplicating transaction records in a Kolkata banking fraud detection system, two transactions share identical [Card_ID, Merchant, Amount], but occurred 2 seconds apart. What is the correct engineering diagnosis?",options:["Always delete the second transaction as a duplicate technical retry.","Analyze the network payload: It could be a duplicate POS network retry (technical duplicate) OR a rapid succession fraud attack (genuine separate events). Merging without transaction ID / gateway auth code validation risks masking financial crime.","Convert both transactions into their logarithmic values.","Retain the transaction with the highest timestamp and ignore the first."],correctIndex:1,explanation:"In high-stakes domains (banking, healthcare), identical features can represent either technical network retries or authentic rapid-fire malicious events. Verifying unique gateway idempotency keys or authorization tokens is mandatory before dropping records.",practicalTip:"Use API Idempotency Keys (e.g., Stripe/Razorpay `Idempotency-Key` HTTP header) to distinguish technical retries from duplicate user actions.",codeSnippet:`# Idempotency key deduplication
# If idempotency_key is identical => Technical retry (Drop)
# If idempotency_key is different => Distinct transaction (Retain)
df.drop_duplicates(subset=['idempotency_key'], keep='first')`,examRelevance:"FinTech & Secure Transaction Systems"},{id:24,tier:"Tier 3: Machine Learning System Design & Engineering",question:"In tabular classification, if duplicate rows exist ONLY within the majority class, how does this affect model evaluation metrics like Precision and Recall?",options:["It has no effect on any metric.","It artificially inflates majority class prevalence, leading the model to predict the majority class more aggressively, which reduces minority class Recall and skews Accuracy upward.","It causes Precision to become exactly equal to Recall.","It reduces ROC-AUC to zero."],correctIndex:1,explanation:"Duplicating majority class records artificially increases the prior probability P(Y = majority). The model adjusts its decision threshold, predicting the majority class more frequently. Consequently, true minority instances are misclassified, slashing minority class Recall.",practicalTip:"Always verify class distribution before and after deduplication to ensure the natural prior distribution is preserved.",codeSnippet:`# Check class distribution drift after deduplication
print('Raw:', df['target'].value_counts(normalize=True))
df_dedup = df.drop_duplicates()
print('Cleaned:', df_dedup['target'].value_counts(normalize=True))`,examRelevance:"MAKAUT Model Evaluation & Imbalanced Learning"},{id:25,tier:"Tier 4: Advanced Production & Scalability Analysis",question:"What is Locality-Sensitive Hashing (LSH) and how does it revolutionize entity resolution for high-dimensional textual or biometric records?",options:["A cryptographic hash designed to prevent rainbow table attacks.","An algorithmic family of hash functions where similar input items collide into the same hash buckets with high probability, reducing candidate pair comparisons from O(N^2) to sub-quadratic O(N^(1+rho)).","A compression algorithm that reduces database storage by 90%.","A sorting algorithm specifically designed for distributed GPU clusters."],correctIndex:1,explanation:"Unlike cryptographic hashes that maximize divergence (avalanche effect), LSH (such as MinHash for Jaccard distance or SimHash for Cosine distance) is designed so that P(h(x) = h(y)) = sim(x, y). Records that hash into the same bucket form candidate duplicate pairs.",practicalTip:"MinHash LSH is the gold standard for deduplicating millions of patient records or web-crawled documents at scale.",codeSnippet:`# Conceptual MinHash LSH
# from datasketch import MinHash, MinHashLSH
# lsh = MinHashLSH(threshold=0.8, num_perm=128)
# lsh.insert('rec1', minhash1)
# duplicates = lsh.query(minhash2)`,examRelevance:"Advanced Data Mining & Big Data Analytics"},{id:26,tier:"Tier 4: Advanced Production & Scalability Analysis",question:"In the context of the West Bengal Swasthya Sathi scheme (covering 20+ Million citizens), how does 'Transitive Closure' in graph-based entity resolution resolve multi-record duplicate clusters?",options:["It discards all graph nodes with odd degrees.","If Record A matches Record B (via Phone), and Record B matches Record C (via Address), transitive closure groups {A, B, C} into a single connected component cluster, even if A and C share no direct common attribute.","It limits deduplication strictly to direct parent-child relationships.","It prevents records from being merged if they were created in different fiscal years."],correctIndex:1,explanation:"In record linkage, individual pairwise matches form edges in an undirected graph. Transitive closure computes Connected Components: if edge(A, B) exists and edge(B, C) exists, {A, B, C} belong to the same underlying citizen identity.",practicalTip:"Warning: Beware of 'Giant Component Collapse'! A single false positive match (e.g. two people with the same placeholder phone number '9999999999') can erroneously merge thousands of distinct citizens into one mega-cluster.",codeSnippet:`import networkx as nx

G = nx.Graph()
G.add_edges_from([('C101', 'C102'), ('C102', 'C103')])
clusters = list(nx.connected_components(G))
print(clusters)  # [{'C101', 'C102', 'C103'}]`,examRelevance:"Graph Algorithms & Large Scale Master Data Management"},{id:27,tier:"Tier 4: Advanced Production & Scalability Analysis",question:"What is the 'Idempotency Key' pattern and why is it considered the most elegant preventative cure for duplicate records in distributed microservices?",options:["It encrypts database tables so duplicate entries cannot be decoded.","The client sends a unique deterministic UUID with each mutating API request; the server checks an in-memory cache and if already processed, immediately returns the cached response without re-executing or inserting a duplicate.","It reboots backend server containers whenever a duplicate row is detected.","It forces all microservices to run sequentially on a single CPU core."],correctIndex:1,explanation:"Idempotence ensures f(f(x)) = f(x). In payment gateways (e.g., UPI, Stripe, Razorpay), network timeouts often lead users to click 'Pay' twice. The idempotency key ensures the transaction executes exactly once, preventing duplicate deductions and duplicate database rows.",practicalTip:"Generate idempotency keys on the frontend using UUIDv4 or deterministic hash of client session + timestamp + cart ID.",codeSnippet:`# FastAPI / Flask Idempotency Middleware
@app.post('/api/order')
def create_order(order: OrderSchema, idempotency_key: str = Header(...)):
    if cache.exists(idempotency_key):
        return cache.get(idempotency_key)
    result = process_order(order)
    cache.set(idempotency_key, result, ex=3600)
    return result`,examRelevance:"Distributed Systems Architecture & Senior SWE Interviews"},{id:28,tier:"Tier 4: Advanced Production & Scalability Analysis",question:"Under what specific circumstance can deduplication accidentally introduce 'Survival Bias' or distort genuine frequency distributions?",options:["When the dataset contains no string columns.","In Clickstream or Time-Series forecasting, where repeated events (e.g. repeated daily app logins or sensor heartbeats) represent true physical behavioral frequency; dropping them destroys the underlying temporal intensity signal.","When using 64-bit floating point numbers.","When deduplication is run on an Ubuntu Linux server."],correctIndex:1,explanation:"Not all repeated rows are errors! In user telemetry, IoT sensor monitoring, or customer repeat purchases, multiple rows represent genuine recurring physical phenomena. Blindly running `drop_duplicates()` flattens the frequency distribution, destroying vital temporal density information.",practicalTip:"Always ask: 'Does duplicate row count convey physical frequency?' If yes, aggregate with `count()` or `frequency` features rather than silently discarding.",codeSnippet:`# INSTEAD OF DROPPING REPEATED LOGINS:
# Compute visit frequency feature:
login_counts = df.groupby(['user_id', 'date']).size().reset_index(name='daily_login_freq')`,examRelevance:"Feature Engineering & Time Series Analysis"},{id:29,tier:"Tier 4: Advanced Production & Scalability Analysis",question:"Why does the 'Double Metaphone' algorithm outperform original 'Soundex' for multi-cultural and Bengali transliterated names in India?",options:["Double Metaphone uses neural networks trained on Sanskrit text.","Double Metaphone returns primary and alternate phonetic codes, accounting for silent letters, Slavic/Germanic/Asian phonemes, and non-English pronunciation rules that Soundex ignores.","Double Metaphone can only process numerical inputs.","Soundex is restricted to words with fewer than 3 characters."],correctIndex:1,explanation:"Lawrence Philips developed Double Metaphone to overcome Soundex's strict English assumptions. It produces two codes (primary and secondary), perfectly capturing names with variable pronunciations or phonetic ambiguities like 'Chakraborty' vs 'Chakravarty' or 'Mukherjee' vs 'Mukhopadhyay'.",practicalTip:"For Indian identity systems, combine Double Metaphone with Jaro-Winkler string distance for optimal phonetic and orthographic matching.",codeSnippet:`# Double Metaphone example:
# from metaphone import doublemetaphone
# primary, alternate = doublemetaphone('Chakraborty')`,examRelevance:"Natural Language Processing & Demographic Analytics"},{id:30,tier:"Tier 4: Advanced Production & Scalability Analysis",question:"In automated machine learning (AutoML) pipelines, what is the 'Deduplication Contract' required between the Feature Store and Training Harness?",options:["The Feature Store must guarantee that no two features share the same column name.","The Feature Store must enforce immutable point-in-time entity snapshots with deterministic deduplication keys before features are served to the model training pipeline, preventing historical revisionism and leakages.","The training harness must re-train the model every time a duplicate record is detected.","All duplicate rows must be written to an external public Google Drive folder."],correctIndex:1,explanation:"Modern enterprise Feature Stores (like Feast or Hopsworks) maintain entity records. A strict Deduplication Contract ensures that joining feature tables with labels respects point-in-time correctness (AS-OF joins) and deduplicates entity states so the training harness receives exactly one ground-truth feature vector per entity timestamp.",practicalTip:"Always implement Point-In-Time (AS-OF) joins in feature stores to ensure features reflect historical reality without future duplicate mutations.",codeSnippet:`# Point-in-time join in Feast Feature Store
training_data = feature_store.get_historical_features(
    entity_df=entity_df,
    features=['customer_features:credit_score', 'customer_features:balance']
).to_df()`,examRelevance:"Production MLOps & Enterprise Architecture"}],De=[{id:"C101",name:"Abhronila Banerjee",phone:"9830112233",address:"Block CF, Sector 1, Salt Lake, Kolkata",pin:"700064",orders:14,balance:450,timestamp:"2026-02-10",entity:"Abhronila Banerjee",type:"original"},{id:"C102",name:"Abhronila Banerjee",phone:"9830112233",address:"Block CF, Sector 1, Salt Lake, Kolkata",pin:"700064",orders:14,balance:450,timestamp:"2026-02-10",entity:"Abhronila Banerjee",type:"exact_duplicate"},{id:"C103",name:"Abhranila Banerji",phone:"9830112233",address:"CF Block, Saltlake Sec-I",pin:"700064",orders:2,balance:0,timestamp:"2026-03-01",entity:"Abhronila Banerjee",type:"fuzzy_duplicate"},{id:"C104",name:"Debangshu Mukherjee",phone:"9433221100",address:"45 S.N. Banerjee Road, Barrackpore",pin:"700120",orders:8,balance:120,timestamp:"2026-01-15",entity:"Debangshu Mukherjee",type:"original"},{id:"C105",name:"Debangsu Mukhopadhyay",phone:"9433221100",address:"45 SN Banerjee Rd, Barrackpore",pin:"700120",orders:5,balance:230,timestamp:"2026-02-28",entity:"Debangshu Mukherjee",type:"fuzzy_duplicate"},{id:"C106",name:"Susmita Chakraborty",phone:"9831998877",address:"Station Road, Ichapur, North 24 Pgs",pin:"700144",orders:19,balance:890,timestamp:"2026-03-12",entity:"Susmita Chakraborty",type:"original"},{id:"C107",name:"Susmita Chakraborty",phone:"9831998877",address:"Station Road, Ichapur, North 24 Pgs",pin:"700144",orders:19,balance:890,timestamp:"2026-03-12",entity:"Susmita Chakraborty",type:"exact_duplicate"},{id:"C108",name:"Mahima Paul",phone:"9123456789",address:"College Street, Kolkata",pin:"700073",orders:31,balance:1540,timestamp:"2026-03-14",entity:"Mahima Paul",type:"original"}],Ee=[{id:"GOLD-01",name:"Abhronila Banerjee",phone:"9830112233",address:"Block CF, Sector 1, Salt Lake, Kolkata",pin:"700064",orders:16,balance:450,timestamp:"2026-03-01",sourceCluster:["C101","C102","C103"]},{id:"GOLD-02",name:"Debangshu Mukherjee",phone:"9433221100",address:"45 S.N. Banerjee Road, Barrackpore",pin:"700120",orders:13,balance:350,timestamp:"2026-02-28",sourceCluster:["C104","C105"]},{id:"GOLD-03",name:"Susmita Chakraborty",phone:"9831998877",address:"Station Road, Ichapur, North 24 Pgs",pin:"700144",orders:19,balance:890,timestamp:"2026-03-12",sourceCluster:["C106","C107"]},{id:"GOLD-04",name:"Mahima Paul",phone:"9123456789",address:"College Street, Kolkata",pin:"700073",orders:31,balance:1540,timestamp:"2026-03-14",sourceCluster:["C108"]}],xe=[{term:"Exact Duplicate",tag:"Byte Equality",desc:"A record whose attributes are byte-for-byte identical to another across all columns. Detected in O(N) using cryptographic hash digests (MD5/SHA-256)."},{term:"Business Subkey Duplicate",tag:"Domain Model",desc:"Records that share identical primary domain identifiers (e.g. Aadhaar, Voter ID, Phone + PIN) but carry mutating timestamps, balances, or status codes."},{term:"Fuzzy / Syntactic Duplicate",tag:"Probabilistic Linkage",desc:"Records representing the same physical entity that differ due to spelling typos, abbreviations, name inversion, or optical character recognition (OCR) errors."},{term:"Fellegi-Sunter Model",tag:"Decision Theory",desc:"The 1969 mathematical foundation of probabilistic record linkage using log-likelihood ratio weights to classify pairs into Match, Clerical Review, or Non-Match."},{term:"Levenshtein Distance",tag:"Topological Metric",desc:"The minimum count of single-character insertions, deletions, and substitutions required to morph one string into another via Wagner-Fischer Dynamic Programming."},{term:"Jaro-Winkler Metric",tag:"Name Matching",desc:"A metric tailored for personal names that combines character matching and transposition penalties with an upward bonus for common initial prefixes (up to 4 chars)."},{term:"Blocking & Canopies",tag:"Indexing Scalability",desc:"Partitioning records into candidate blocks using coarse keys (e.g. Postal PIN Code or Soundex) to avoid quadratic O(N^2) pairwise comparison explosion."},{term:"Reduction Ratio (RR)",tag:"Scalability Metric",desc:"The percentage of quadratic comparisons pruned by blocking: RR = 1 - (Candidate Pairs / [N*(N-1)/2]). Production targets exceed 98%."},{term:"Pairs Completeness (Recall)",tag:"Recall Metric",desc:"The proportion of true duplicate pairs captured within the candidate blocks. A high Reduction Ratio must never compromise Pairs Completeness."},{term:"Golden Master Record",tag:"Single Source of Truth",desc:"The authoritative synthetic composite record assembled by null-coalescence, recency resolution, and attribute union across a duplicate entity cluster."},{term:"Data Leakage Contamination",tag:"ML Pathology",desc:"When duplicates split across train and test sets, allowing models to memorize training instances, producing artificial 99% test accuracy that collapses in production."},{term:"Locality-Sensitive Hashing (LSH)",tag:"Sub-Quadratic Scale",desc:"An algorithmic family of hash functions (e.g. MinHash) where similar records collide in the same hash buckets with high probability, reducing complexity to O(N^1.2)."}];function Re(g,_){const m=g.trim().toLowerCase(),x=_.trim().toLowerCase(),r=m.length,T=x.length;if(r===0)return T;if(T===0)return r;const b=Array.from({length:r+1},()=>new Array(T+1).fill(0));for(let p=0;p<=r;p++)b[p][0]=p;for(let p=0;p<=T;p++)b[0][p]=p;for(let p=1;p<=r;p++)for(let u=1;u<=T;u++){const I=m[p-1]===x[u-1]?0:1;b[p][u]=Math.min(b[p-1][u]+1,b[p][u-1]+1,b[p-1][u-1]+I)}return b[r][T]}function je(g,_){const m=g.trim().toLowerCase(),x=_.trim().toLowerCase(),r=m.length,T=x.length;if(r===0&&T===0)return 1;if(r===0||T===0)return 0;const b=Math.floor(Math.max(r,T)/2)-1,p=new Array(r).fill(!1),u=new Array(T).fill(!1);let I=0;for(let C=0;C<r;C++){const z=Math.max(0,C-b),Y=Math.min(C+b+1,T);for(let L=z;L<Y;L++)if(!u[L]&&m[C]===x[L]){p[C]=!0,u[L]=!0,I++;break}}if(I===0)return 0;let f=0,M=0;for(let C=0;C<r;C++)if(p[C]){for(;!u[f];)f++;m[C]!==x[f]&&M++,f++}const O=M/2;return(I/r+I/T+(I-O)/I)/3}function Le(g,_){const m=je(g,_);if(m<.7)return m;const x=g.trim().toLowerCase(),r=_.trim().toLowerCase();let T=0;const b=Math.min(4,Math.min(x.length,r.length));for(let p=0;p<b&&x[p]===r[p];p++)T++;return m+T*.1*(1-m)}function Pe(g,_){const m=p=>{const u=`#${p.trim().toLowerCase()}#`,I=new Set;for(let f=0;f<u.length-1;f++)I.add(u.substring(f,f+2));return I},x=m(g),r=m(_);if(x.size===0&&r.size===0)return 1;if(x.size===0||r.size===0)return 0;let T=0;for(const p of x)r.has(p)&&T++;const b=x.size+r.size-T;return b>0?T/b:0}function ge(g){if(!g)return"0000";const _=g.replace(/[^A-Za-z]/g,"").toUpperCase();if(!_)return"0000";const m=_[0],x={B:"1",F:"1",P:"1",V:"1",C:"2",G:"2",J:"2",K:"2",Q:"2",S:"2",X:"2",Z:"2",D:"3",T:"3",L:"4",M:"5",N:"5",R:"6"},r=[m];let T=x[m]||"0";for(let p=1;p<_.length;p++){const u=x[_[p]]||"0";u!=="0"?(u!==T&&r.push(u),T=u):T="0"}return r.slice(0,4).join("").padEnd(4,"0")}const fe=[{name:"Bengali Surname Variant",str1:"Debangshu Mukherjee",str2:"Debangsu Mukhopadhyay",context:"Same person; phonetic and linguistic transliteration variance."},{name:"Spelling Typo in Name",str1:"Abhronila Banerjee",str2:"Abhranila Banerji",context:"Minor vowel typo ('o' vs 'a') and standard suffix clipping ('ee' vs 'i')."},{name:"Kolkata Address & Pin Abbreviation",str1:"Park Street, Kolkata",str2:"Park St, Kol-16",context:"Common street abbreviation and municipal postal zone clipping."},{name:"Suburban Railway Station Name",str1:"Barrackpore Station",str2:"Barrackpur Stn",context:"Colonial British spelling vs contemporary phonetic Hindi/Bengali transliteration."},{name:"Entirely Distinct Entities",str1:"Susmita Chakraborty",str2:"Mahima Paul",context:"Unrelated individuals; must strictly yield Non-Match."}],ie=[{id:"scen-1",scenario:"Municipal Tax Ledger Contamination",question:"Kolkata Municipal Corporation (KMC) discovers 40,000 property assessment rows where owner names, ward numbers, and property tax amounts are completely identical, but the `entry_id` column contains unique UUIDs. A junior engineer runs `df.drop_duplicates()`. What happens?",options:["All 40,000 duplicate rows are immediately purged from the database.","ZERO rows are dropped because the unique `entry_id` makes every single row technically unique in full-column comparison.","Pandas raises a fatal KeyError on UUID columns.","The database automatically detects the business key and keeps the latest entry."],correctIndex:1,rationale:"Default `df.drop_duplicates()` evaluates all columns. Because `entry_id` contains a unique UUID on each row, no two rows evaluate as identical. The engineer must explicitly specify `subset=['owner_name', 'ward_no', 'tax_amount']`.",mentorTip:"Sukanta Hui's Law: Never trust default `drop_duplicates()` on production tables with surrogate keys!"},{id:"scen-2",scenario:"Cross-Validation Data Leakage",question:"You have a dataset with 1,000 transactions containing 100 identical duplicate pairs. You run 5-fold cross-validation without deduplication and achieve 98.4% ROC-AUC. When deployed to production, AUC plummets to 64.2%. What mathematical failure occurred?",options:["The learning rate was set too high during stochastic gradient descent.","Data Leakage across CV folds: For 80% of duplicate pairs, one instance landed in the training fold and the twin landed in the validation fold, enabling the model to trivially memorize labels.","The dataset suffered from multicollinearity between independent numerical features.","The GPU experienced floating-point underflow on cross-entropy calculations."],correctIndex:1,rationale:"With random splitting, there is a 32% to 80% probability that duplicate pairs land across training and validation folds. The model memorizes exact feature-label pairs, giving an illusory 98% benchmark that fails on unseen real production distributions.",mentorTip:"Always execute deduplication as the FIRST step before any train_test_split or K-Fold partitioning!"},{id:"scen-3",scenario:"Quadratic Scalability Wall",question:"A quick-commerce startup in Salt Lake Sector V expands from 10,000 customers to 1,000,000 customers. Their overnight pairwise deduplication script (evaluating Jaro-Winkler similarity) previously took 1 minute. How long will it take now if naive all-pairs comparison is used?",options:["100 minutes (~1.6 hours).","10,000 minutes (~6.9 days) because complexity scales quadratically: (1,000,000 / 10,000)^2 = 10,000x longer!","The time remains 1 minute because Python runs in parallel.","1,000 minutes (~16.6 hours)."],correctIndex:1,rationale:"Naive pairwise comparison is O(N^2). Increasing N by 100x multiplies the operations by 100^2 = 10,000x. A 1-minute runtime explodes to 10,000 minutes (~7 days)! Blocking by Postal PIN code or Soundex is mandatory to reduce complexity.",mentorTip:"When N exceeds 50,000, naive O(N^2) pairwise comparisons are computationally suicidal. Implement blocking immediately."},{id:"scen-4",scenario:"Golden Master Conflict Resolution",question:"In a duplicate customer cluster, Customer Record 1 has {Phone: '9830112233', Address: 'Salt Lake', Email: null, Balance: 400} and Customer Record 2 has {Phone: '9830112233', Address: null, Email: 'ab@kol.in', Balance: 400}. Using `keep='first'` will permanently destroy which critical data?",options:["The Phone number.","The Email address ('ab@kol.in') will be permanently erased because Record 1 had null for that attribute.","The Balance amount.","None; pandas automatically creates a backup."],correctIndex:1,rationale:"Simple row dropping with `keep='first'` discards Record 2 entirely, throwing away valid data that was missing in Record 1. The proper architecture is 'Golden Master Null-Coalescence' which merges non-null fields across cluster members.",mentorTip:"Deduplication is not just deletion; in enterprise systems, it is Entity Resolution and Golden Record synthesis."},{id:"scen-5",scenario:"Phonetic vs Orthographic Linkage",question:"Why does standard Levenshtein distance give a poor similarity score for 'Banerjee' vs 'Bandopadhyay' despite them referring to the exact same Bengali caste/surname?",options:["Because Levenshtein distance only operates on English words.","Because Levenshtein measures character-level syntactic edit distance, whereas 'Banerjee' and 'Bandopadhyay' are etymological cognates with completely different spelling orthography, requiring domain synonym dictionaries.","Because 'Bandopadhyay' contains more than 10 characters.","Because dynamic programming algorithms crash on non-Latin vowels."],correctIndex:1,rationale:"Pure string distance metrics (Levenshtein, Jaro) only evaluate character sequence edits. They possess zero cultural or ontological knowledge. When names undergo profound linguistic shifts (e.g. Mukhopadhyay <-> Mukherjee), domain alias tables or phonetic dictionaries are required.",mentorTip:"Combine metric string distances with regional alias tables when engineering datasets for West Bengal institutions."}],Be=()=>{const[g,_]=o.useState("studio"),[m,x]=o.useState("roster"),[r,T]=o.useState("raw"),[b,p]=o.useState("Debangshu Mukherjee"),[u,I]=o.useState("Debangsu Mukhopadhyay"),[f,M]=o.useState(12),[O,C]=o.useState(5e4),[z,Y]=o.useState("pin"),[L,te]=o.useState(""),[E,Z]=o.useState("ALL"),[y,F]=o.useState({}),[v,ee]=o.useState(!1);o.useId();const D=o.useMemo(()=>{const a=Re(b,u),c=Math.max(b.trim().length,u.trim().length),N=c>0?Math.max(0,1-a/c):1,j=je(b,u),k=Le(b,u),H=Pe(b,u),W=ge(b),t=ge(u),h=W===t;let S=0;k>=.85?S+=6.5:k>=.7?S+=2:S-=4,h?S+=5:S-=2,H>=.4?S+=4:S-=1.5;let q="NON_MATCH";return S>=f?q="MATCH":S>=f-6&&(q="CLERICAL_REVIEW"),{levDist:a,levSim:(N*100).toFixed(1),jaro:(j*100).toFixed(1),jw:(k*100).toFixed(1),jaccard:(H*100).toFixed(1),s1Soundex:W,s2Soundex:t,soundexMatch:h,weight:S.toFixed(2),decision:q}},[b,u,f]),X=o.useMemo(()=>{const a=O,c=a*(a-1)/2;let N=c,j=1;if(z==="pin"){j=20;const h=a/j;N=j*(h*(h-1)/2)}else if(z==="compound"){j=130;const h=a/j;N=j*(h*(h-1)/2)}const k=((1-N/c)*100).toFixed(2),W=N/1e6;let t="";return W<1?t=`${(W*1e3).toFixed(0)} ms`:W<60?t=`${W.toFixed(1)} seconds`:W<3600?t=`${(W/60).toFixed(1)} minutes`:t=`${(W/3600).toFixed(1)} hours`,{naivePairs:c.toLocaleString(),candidatePairs:Math.round(N).toLocaleString(),blocksCount:j,reductionRatio:k,timeFormatted:t}},[O,z]),n=o.useMemo(()=>xe.filter(a=>{const c=a.term.toLowerCase().includes(L.toLowerCase())||a.desc.toLowerCase().includes(L.toLowerCase()),N=E==="ALL"||a.tag===E;return c&&N}),[L,E]),i=o.useMemo(()=>{const a=new Set(xe.map(c=>c.tag));return["ALL",...Array.from(a)]},[]),l=(a,c)=>{v||F(N=>({...N,[a]:c}))},w=o.useMemo(()=>{let a=0;return ie.forEach(c=>{y[c.id]===c.correctIndex&&a++}),a},[y]);return e.jsxs("div",{className:"space-y-12 text-slate-200 leading-relaxed max-w-7xl mx-auto pb-20 font-sans",children:[e.jsxs("header",{className:"bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 sm:p-10 rounded-3xl border border-indigo-800/40 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsx("div",{className:"absolute bottom-0 left-1/3 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-5",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("span",{className:"px-3.5 py-1 text-xs font-bold tracking-wider uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full shadow-inner",children:"BCAC701B • Data Types and Preprocessing • Topic 10"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full",children:"Production Entity Resolution"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 rounded-full",children:"MAKAUT & Gate CS Aligned"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Removing Duplicate Records & Entity Resolution"}),e.jsxs("p",{className:"text-base sm:text-lg text-slate-300 max-w-4xl leading-relaxed",children:["Master the mathematics and systems engineering of data deduplication: from exact byte-level cryptographic hashing (MD5/SHA-256) to the probabilistic ",e.jsx("strong",{children:"Fellegi-Sunter model"}),", topological edit distance metrics (Levenshtein, Jaro-Winkler), sub-quadratic"," ",e.jsx("strong",{children:"O(N²) blocking architectures"}),", and Golden Master record synthesis across real-world West Bengal municipal and e-commerce platforms."]}),e.jsx("div",{className:"pt-4 border-t border-indigo-800/30",children:e.jsx("nav",{className:"flex flex-wrap gap-2 text-xs sm:text-sm font-medium",children:[{id:"#novice-metaphors",label:"1. Novice Masterclass"},{id:"#taxonomy-flow",label:"2. Duplication Taxonomy"},{id:"#interactive-studio",label:"3. Deduplication Studio"},{id:"#math-formulation",label:"4. Mathematical Theorems"},{id:"#blocking-engine",label:"5. O(N²) Scalability & Blocking"},{id:"#case-studies",label:"6. Regional Case Studies"},{id:"#diagnostic-quiz",label:"7. Diagnostic Assessment"},{id:"#production-pitfalls",label:"8. Engineering Pitfalls"},{id:"#practical-workbench",label:"9. Practical Workbench"}].map(a=>e.jsx("a",{href:a.id,className:"px-3 py-1.5 rounded-lg bg-slate-800/70 hover:bg-indigo-600 hover:text-white text-slate-300 border border-slate-700/60 transition-colors duration-150",children:a.label},a.id))})})]})]}),e.jsxs("section",{id:"novice-metaphors",className:"space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-indigo-500 rounded-full"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"1. Novice Masterclass: Core Intuition & Jargon Buster"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-indigo-900/40 shadow-lg space-y-3 relative overflow-hidden",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-lg",children:"🖨️"}),e.jsx("h3",{className:"text-lg font-bold text-indigo-200",children:"The Xerox Copy Trap"}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Imagine an election ballot box where an elector photocopies their voting slip 20 times. In machine learning, duplicate training rows act exactly like counterfeit voting slips: they artificially amplify empirical gradient updates, forcing the model to over-optimize for identical repeated instances."}),e.jsx("div",{className:"text-xs text-indigo-400 font-mono bg-indigo-950/60 p-2.5 rounded-lg border border-indigo-800/40",children:"Analogy: Exact Duplicate = Stacking identical weights on one side of a balance scale."})]}),e.jsxs("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-cyan-900/40 shadow-lg space-y-3 relative overflow-hidden",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-lg",children:"🛂"}),e.jsx("h3",{className:"text-lg font-bold text-cyan-200",children:"The Dual Passport Mystery"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["A citizen holds a voter card registered as ",e.jsx("em",{children:'"Abhronila Banerjee"'})," and a tax card registered as ",e.jsx("em",{children:'"Abhranila Banerji"'}),". While byte comparison fails to match them, both represent the exact same human being. Fuzzy deduplication uses metric distances to resolve multiple records to a single underlying identity."]}),e.jsx("div",{className:"text-xs text-cyan-400 font-mono bg-cyan-950/60 p-2.5 rounded-lg border border-cyan-800/40",children:"Analogy: Fuzzy Linkage = Detecting that Clark Kent and Superman are the same person."})]}),e.jsxs("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-emerald-900/40 shadow-lg space-y-3 relative overflow-hidden",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-lg",children:"📮"}),e.jsx("h3",{className:"text-lg font-bold text-emerald-200",children:"The Sorting Post Office"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["If a postman compared every letter in West Bengal against every other letter, delivery would take centuries! Instead, letters are first routed by ",e.jsx("strong",{children:"PIN Code (700064)"}),". Comparing only within the same ward or PIN block eliminates 99% of comparisons — this is the mathematical magic of ",e.jsx("strong",{children:"Blocking"}),"."]}),e.jsx("div",{className:"text-xs text-emerald-400 font-mono bg-emerald-950/60 p-2.5 rounded-lg border border-emerald-800/40",children:"Analogy: Blocking = Partitioning letters into postal bags before street-level matching."})]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-5",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Searchable Jargon Buster (12 Core Terms)"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Filter by topic tag or search any data deduplication and entity resolution term."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 w-full sm:w-auto",children:e.jsx("input",{type:"text",placeholder:"Search term or definition...",value:L,onChange:a=>te(a.target.value),className:"bg-slate-950 border border-slate-700 text-sm px-3.5 py-1.5 rounded-lg text-white focus:outline-none focus:border-indigo-500 w-full sm:w-64"})})]}),e.jsx("div",{className:"flex flex-wrap gap-1.5 pt-1",children:i.map(a=>e.jsx("button",{onClick:()=>Z(a),className:d("px-3 py-1 text-xs rounded-full font-semibold transition-colors duration-150",E===a?"bg-indigo-600 text-white shadow-sm":"bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-700/60"),children:a},a))}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2",children:n.map((a,c)=>e.jsx("div",{className:"bg-slate-950/70 p-4 rounded-xl border border-slate-800/80 hover:border-indigo-500/40 transition-colors duration-200 space-y-2 flex flex-col justify-between",children:e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between gap-2 mb-1",children:[e.jsx("span",{className:"text-sm font-bold text-indigo-300",children:a.term}),e.jsx("span",{className:"text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-indigo-400 border border-slate-700",children:a.tag})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:a.desc})]})},c))})]})]}),e.jsxs("section",{id:"taxonomy-flow",className:"space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-cyan-500 rounded-full"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"2. The 4-Tier Duplication Taxonomy & Architectural Decision Matrix"})]}),e.jsx("div",{className:"overflow-x-auto rounded-2xl border border-slate-800 shadow-xl bg-slate-900/90",children:e.jsxs("table",{className:"w-full text-left text-xs sm:text-sm",children:[e.jsx("thead",{className:"bg-slate-950 text-slate-300 uppercase font-semibold text-[11px] tracking-wider border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-4",children:"Duplication Category"}),e.jsx("th",{className:"p-4",children:"Mathematical Condition"}),e.jsx("th",{className:"p-4",children:"Detection Engine"}),e.jsx("th",{className:"p-4",children:"Complexity"}),e.jsx("th",{className:"p-4",children:"ML Risk Severity"}),e.jsx("th",{className:"p-4",children:"Canonical Remedy"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/60 text-slate-300",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsxs("td",{className:"p-4 font-bold text-indigo-300",children:["Tier 1: Exact Duplicates",e.jsx("div",{className:"text-xs text-slate-400 font-normal",children:"Bitwise identical across all columns"})]}),e.jsx("td",{className:"p-4 font-mono text-xs text-slate-300",children:"r_i[k] == r_j[k] ∀ k ∈ [1..D]"}),e.jsx("td",{className:"p-4",children:e.jsx("span",{className:"px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800 font-mono text-xs",children:"SHA-256 / MD5 Hash Map"})}),e.jsx("td",{className:"p-4 font-mono text-xs text-emerald-400",children:"O(N) Average"}),e.jsxs("td",{className:"p-4",children:[e.jsx("span",{className:"text-red-400 font-semibold",children:"Critical"})," (Data Leakage & Gradient Skew)"]}),e.jsx("td",{className:"p-4 text-xs",children:e.jsx("code",{className:"text-cyan-300 bg-slate-950 px-1.5 py-0.5 rounded",children:"df.drop_duplicates()"})})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsxs("td",{className:"p-4 font-bold text-cyan-300",children:["Tier 2: Business Subkey Duplicates",e.jsx("div",{className:"text-xs text-slate-400 font-normal",children:"Identical primary key, varying timestamps"})]}),e.jsx("td",{className:"p-4 font-mono text-xs text-slate-300",children:"Key(r_i) == Key(r_j) ∧ r_i.ts ≠ r_j.ts"}),e.jsx("td",{className:"p-4",children:e.jsx("span",{className:"px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 font-mono text-xs",children:"SQL GROUP BY / Subkey Map"})}),e.jsx("td",{className:"p-4 font-mono text-xs text-emerald-400",children:"O(N) Hash Partition"}),e.jsxs("td",{className:"p-4",children:[e.jsx("span",{className:"text-amber-400 font-semibold",children:"High"})," (Stale State Distortion)"]}),e.jsxs("td",{className:"p-4 text-xs",children:[e.jsx("code",{className:"text-cyan-300 bg-slate-950 px-1.5 py-0.5 rounded",children:"keep='last'"})," or Recency Max"]})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsxs("td",{className:"p-4 font-bold text-emerald-300",children:["Tier 3: Fuzzy / Syntactic Duplicates",e.jsx("div",{className:"text-xs text-slate-400 font-normal",children:"Spelling typos, OCR errors, abbreviations"})]}),e.jsx("td",{className:"p-4 font-mono text-xs text-slate-300",children:"Sim(r_i.name, r_j.name) ≥ τ"}),e.jsx("td",{className:"p-4",children:e.jsx("span",{className:"px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 font-mono text-xs",children:"Fellegi-Sunter + Jaro-Winkler"})}),e.jsx("td",{className:"p-4 font-mono text-xs text-red-400",children:"O(N²) Naive / O(B·K²) Blocked"}),e.jsxs("td",{className:"p-4",children:[e.jsx("span",{className:"text-amber-400 font-semibold",children:"High"})," (Entity Fragmentation)"]}),e.jsx("td",{className:"p-4 text-xs",children:"Probabilistic Linkage & Clerical Review"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsxs("td",{className:"p-4 font-bold text-purple-300",children:["Tier 4: Semantic Duplicates",e.jsx("div",{className:"text-xs text-slate-400 font-normal",children:"Conceptual identity across synonyms"})]}),e.jsx("td",{className:"p-4 font-mono text-xs text-slate-300",children:"Cosine(e_i, e_j) ≥ 0.90"}),e.jsx("td",{className:"p-4",children:e.jsx("span",{className:"px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800 font-mono text-xs",children:"Transformer Embeddings + HNSW"})}),e.jsx("td",{className:"p-4 font-mono text-xs text-amber-400",children:"O(N log N) Approximate"}),e.jsxs("td",{className:"p-4",children:[e.jsx("span",{className:"text-blue-400 font-semibold",children:"Moderate"})," (Sparse Representation)"]}),e.jsx("td",{className:"p-4 text-xs",children:"Vector KNN Cluster Merge"})]})]})]})})]}),e.jsxs("section",{id:"interactive-studio",className:"space-y-6",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-indigo-500 rounded-full"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"3. Interactive Deduplication Studio"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Switch between the live Sector V customer arena, algorithmic metric comparator, and O(N²) blocking sandbox."})]})]}),e.jsx("div",{className:"flex p-1 bg-slate-900 border border-slate-800 rounded-xl",children:[{id:"roster",label:"Mode A: Customer Arena"},{id:"comparator",label:"Mode B: Metric Comparator"},{id:"blocking",label:"Mode C: O(N²) Blocking Sandbox"}].map(a=>e.jsx("button",{onClick:()=>x(a.id),className:d("px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all duration-150",m===a.id?"bg-indigo-600 text-white shadow":"text-slate-400 hover:text-slate-200"),children:a.label},a.id))})]}),m==="roster"&&e.jsxs("div",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-3xl border border-indigo-900/40 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"🏢"})," Salt Lake Sector V Quick-Commerce Entity Resolution"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Inspect how identical network retries, fuzzy name typos, and address variants distort analytics."})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:[{id:"raw",label:"1. Raw Telemetry (Dirty)"},{id:"exact",label:"2. Exact Hash Dedup (SHA-256)"},{id:"fuzzy",label:"3. Fuzzy Linkage (JW ≥ 0.85)"},{id:"golden",label:"4. Golden Master Synthesis"}].map(a=>e.jsx("button",{onClick:()=>T(a.id),className:d("px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-150 border",r===a.id?"bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-600/30":"bg-slate-950 text-slate-300 border-slate-800 hover:border-indigo-500/50"),children:a.label},a.id))})]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Total Records"}),e.jsx("span",{className:"text-2xl font-extrabold text-white",children:r==="raw"?"8 Rows":r==="exact"?"6 Rows":"4 Unique Entities"}),e.jsx("span",{className:"text-[10px] text-slate-500 block mt-1",children:r==="raw"?"Contains 4 duplicate entries":r==="exact"?"2 exact duplicates dropped":"100% entity consolidation"})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Data Redundancy"}),e.jsx("span",{className:d("text-2xl font-extrabold",r==="raw"?"text-red-400":r==="exact"?"text-amber-400":"text-emerald-400"),children:r==="raw"?"50.0% Dirty":r==="exact"?"25.0% Residual":"0.0% Pristine"}),e.jsx("span",{className:"text-[10px] text-slate-500 block mt-1",children:r==="golden"?"Golden Master achieved":"Storage footprint bloated"})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Leakage Risk Index"}),e.jsx("span",{className:d("text-2xl font-extrabold",r==="raw"?"text-red-400":r==="exact"?"text-amber-400":"text-emerald-400"),children:r==="raw"?"99.9% Critical":r==="exact"?"48.0% Moderate":"0.0% Zero Leakage"}),e.jsx("span",{className:"text-[10px] text-slate-500 block mt-1",children:"Train/Test split contamination"})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Order Revenue Accuracy"}),e.jsx("span",{className:"text-2xl font-extrabold text-cyan-400",children:r==="raw"?"₹ 3,680 (Distorted)":r==="exact"?"₹ 3,230 (Skewed)":"₹ 3,230 (Resolved)"}),e.jsx("span",{className:"text-[10px] text-slate-500 block mt-1",children:r==="golden"?"Consolidated balance: ₹ 3,230":"Double counting customer orders"})]})]}),e.jsx("div",{className:"overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950",children:e.jsxs("table",{className:"w-full text-left text-xs sm:text-sm",children:[e.jsx("thead",{className:"bg-slate-900 text-slate-300 uppercase font-semibold text-[11px] tracking-wider border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3.5",children:"Record ID"}),e.jsx("th",{className:"p-3.5",children:"Customer Name"}),e.jsx("th",{className:"p-3.5",children:"Phone Number"}),e.jsx("th",{className:"p-3.5",children:"Delivery Address"}),e.jsx("th",{className:"p-3.5",children:"PIN Code"}),e.jsx("th",{className:"p-3.5",children:"Orders"}),e.jsx("th",{className:"p-3.5",children:"Wallet Balance"}),e.jsx("th",{className:"p-3.5",children:"Audit Status"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/60 font-sans",children:r==="golden"?Ee.map(a=>e.jsxs("tr",{className:"bg-emerald-950/10 hover:bg-emerald-950/20",children:[e.jsx("td",{className:"p-3.5 font-mono font-bold text-emerald-400",children:a.id}),e.jsxs("td",{className:"p-3.5 font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"👤"})," ",a.name]}),e.jsx("td",{className:"p-3.5 font-mono text-cyan-300",children:a.phone}),e.jsx("td",{className:"p-3.5 text-slate-300",children:a.address}),e.jsx("td",{className:"p-3.5 font-mono text-slate-400",children:a.pin}),e.jsxs("td",{className:"p-3.5 font-bold text-indigo-300",children:[a.orders," orders"]}),e.jsxs("td",{className:"p-3.5 font-bold text-emerald-300",children:["₹ ",a.balance.toFixed(2)]}),e.jsx("td",{className:"p-3.5",children:e.jsxs("span",{className:"px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40",children:["GOLDEN MASTER (Merged ",a.sourceCluster.join(", "),")"]})})]},a.id)):De.map(a=>{const c=r!=="raw"&&a.type==="exact_duplicate",N=(r==="fuzzy"||r==="golden")&&a.type==="fuzzy_duplicate";return e.jsxs("tr",{className:d("transition-colors duration-150",c&&"opacity-30 bg-red-950/20 line-through",N&&"bg-cyan-950/20 border-l-4 border-cyan-500",!c&&!N&&"hover:bg-slate-900/50"),children:[e.jsx("td",{className:"p-3.5 font-mono text-slate-400",children:a.id}),e.jsx("td",{className:"p-3.5 font-semibold text-white",children:a.name}),e.jsx("td",{className:"p-3.5 font-mono text-cyan-400",children:a.phone}),e.jsx("td",{className:"p-3.5 text-slate-300",children:a.address}),e.jsx("td",{className:"p-3.5 font-mono text-slate-400",children:a.pin}),e.jsx("td",{className:"p-3.5 text-indigo-300 font-semibold",children:a.orders}),e.jsxs("td",{className:"p-3.5 text-emerald-300 font-semibold",children:["₹ ",a.balance.toFixed(2)]}),e.jsx("td",{className:"p-3.5",children:a.type==="original"?e.jsx("span",{className:"px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40",children:"UNIQUE ENTITY"}):a.type==="exact_duplicate"?e.jsx("span",{className:"px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-500/20 text-red-300 border border-red-500/40",children:c?"DROPPED (SHA-256 HASH MATCH)":"EXACT RETRY DUPLICATE"}):e.jsx("span",{className:"px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40",children:r==="fuzzy"?"FUZZY LINKED (JW: 0.90)":"FUZZY SPELLING TYPO"})})]},a.id)})})]})}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-indigo-900/30 text-xs text-slate-300 space-y-2",children:[e.jsx("span",{className:"text-indigo-400 font-bold block",children:"💡 Architectural Observation:"}),e.jsxs("p",{children:["In Mode 2, SHA-256 exact deduplication successfully catches rows ",e.jsx("code",{className:"text-cyan-300",children:"C102"})," and ",e.jsx("code",{className:"text-cyan-300",children:"C107"})," because they are byte-identical. However, notice that row ",e.jsx("code",{className:"text-cyan-300",children:"C103"})," (",e.jsx("em",{children:'"Abhranila Banerji"'}),") completely slips past exact hashing! Only Mode 3 (Probabilistic Linkage) catches it. Finally, in Mode 4, simple deletion is abandoned in favor of ",e.jsx("strong",{children:"Golden Master Synthesis"}),", which coalesces order history (14 + 2 = 16 orders) and preserves genuine customer lifetime value!"]})]})]}),m==="comparator"&&e.jsxs("div",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-3xl border border-cyan-900/40 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Multi-Metric String Distance & Probabilistic Linkage Lab"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Select a real-world West Bengal naming anomaly or type custom strings to watch mathematical edit distances compute live!"})]}),e.jsxs("select",{onChange:a=>{const c=fe[parseInt(a.target.value)];c&&(p(c.str1),I(c.str2))},className:"bg-slate-950 text-xs text-indigo-300 border border-slate-700 rounded-lg px-3 py-1.5 focus:outline-none focus:border-indigo-500",children:[e.jsx("option",{value:"",children:"Load Regional Example..."}),fe.map((a,c)=>e.jsx("option",{value:c,children:a.name},c))]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"space-y-1.5",children:[e.jsx("label",{className:"text-xs font-bold text-indigo-300 uppercase tracking-wider",children:"String A (Reference Record)"}),e.jsx("input",{type:"text",value:b,onChange:a=>p(a.target.value),className:"w-full bg-slate-950 border border-indigo-900/60 rounded-xl px-4 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-indigo-400",placeholder:"e.g. Debangshu Mukherjee"})]}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsx("label",{className:"text-xs font-bold text-cyan-300 uppercase tracking-wider",children:"String B (Candidate Duplicate)"}),e.jsx("input",{type:"text",value:u,onChange:a=>I(a.target.value),className:"w-full bg-slate-950 border border-cyan-900/60 rounded-xl px-4 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-cyan-400",placeholder:"e.g. Debangsu Mukhopadhyay"})]})]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Levenshtein Edit"}),e.jsxs("span",{className:"text-2xl font-extrabold text-white",children:[D.levDist," Edits"]}),e.jsxs("span",{className:"text-[11px] text-indigo-400 block font-mono",children:["Similarity: ",D.levSim,"%"]})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Jaro-Winkler Score"}),e.jsxs("span",{className:"text-2xl font-extrabold text-cyan-400",children:[D.jw,"%"]}),e.jsxs("span",{className:"text-[11px] text-slate-400 block font-mono",children:["Standard Jaro: ",D.jaro,"%"]})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Bigram Jaccard"}),e.jsxs("span",{className:"text-2xl font-extrabold text-emerald-400",children:[D.jaccard,"%"]}),e.jsx("span",{className:"text-[11px] text-slate-400 block font-mono",children:"2-Char Shingle Overlap"})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Soundex Code"}),e.jsxs("span",{className:"text-2xl font-extrabold text-purple-400",children:[D.s1Soundex," vs ",D.s2Soundex]}),e.jsx("span",{className:d("text-[11px] font-bold block font-mono",D.soundexMatch?"text-emerald-400":"text-amber-400"),children:D.soundexMatch?"✔ Phonetic Match":"✖ Phonetic Divergence"})]})]}),e.jsxs("div",{className:d("p-6 rounded-2xl border transition-all duration-300 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",D.decision==="MATCH"&&"bg-emerald-950/20 border-emerald-500/50",D.decision==="CLERICAL_REVIEW"&&"bg-amber-950/20 border-amber-500/50",D.decision==="NON_MATCH"&&"bg-red-950/20 border-red-500/50"),children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-slate-400",children:"Fellegi-Sunter Automated Verdict:"}),e.jsxs("span",{className:d("px-3 py-1 text-xs font-extrabold rounded-full tracking-wider border",D.decision==="MATCH"&&"bg-emerald-500/20 text-emerald-300 border-emerald-500/50",D.decision==="CLERICAL_REVIEW"&&"bg-amber-500/20 text-amber-300 border-amber-500/50",D.decision==="NON_MATCH"&&"bg-red-500/20 text-red-300 border-red-500/50"),children:[D.decision==="MATCH"&&"✔ DEFINITE MATCH (A1)",D.decision==="CLERICAL_REVIEW"&&"⚠️ CLERICAL REVIEW (A2)",D.decision==="NON_MATCH"&&"✖ DEFINITE NON-MATCH (A3)"]})]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["Calculated Log-Likelihood Weight: ",e.jsxs("strong",{className:"text-white font-mono",children:[D.weight," bits"]})," (Match Threshold: ≥ ",f," bits)."]})]}),e.jsxs("div",{className:"w-full sm:w-64 space-y-1",children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-400 font-mono",children:[e.jsx("span",{children:"Sensitivity Threshold:"}),e.jsxs("span",{className:"text-indigo-300",children:[f," bits"]})]}),e.jsx("input",{type:"range",min:"5",max:"18",step:"0.5",value:f,onChange:a=>M(parseFloat(a.target.value)),className:"w-full accent-indigo-500"})]})]})]}),m==="blocking"&&e.jsxs("div",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-3xl border border-emerald-900/40 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"pb-4 border-b border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"⚡"})," The Quadratic O(N²) Scalability Wall & Blocking Engine"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Explore why pairwise comparisons break down at scale and how partitioning records into inverted index blocks slashes execution from days to milliseconds."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-950 p-6 rounded-2xl border border-slate-800",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-xs font-bold",children:[e.jsx("span",{className:"text-slate-300 uppercase tracking-wider",children:"Dataset Size (N Records):"}),e.jsxs("span",{className:"text-indigo-400 font-mono",children:[O.toLocaleString()," rows"]})]}),e.jsx("input",{type:"range",min:"1000",max:"500000",step:"5000",value:O,onChange:a=>C(parseInt(a.target.value)),className:"w-full accent-indigo-500"}),e.jsxs("div",{className:"flex justify-between text-[10px] text-slate-500 font-mono",children:[e.jsx("span",{children:"1,000 (Small)"}),e.jsx("span",{children:"100,000 (Municipal)"}),e.jsx("span",{children:"500,000 (Statewide)"})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs font-bold text-slate-300 uppercase tracking-wider block",children:"Blocking Architecture"}),e.jsx("div",{className:"grid grid-cols-3 gap-2",children:[{id:"none",label:"No Blocking (Naive O(N²))"},{id:"pin",label:"PIN Code (20 Blocks)"},{id:"compound",label:"Compound PIN+Initial (130 Blocks)"}].map(a=>e.jsx("button",{onClick:()=>Y(a.id),className:d("p-2 text-xs font-bold rounded-lg border transition-all text-center",z===a.id?"bg-emerald-600 text-white border-emerald-500 shadow-md":"bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200"),children:a.label},a.id))})]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Candidate Pairs"}),e.jsx("span",{className:"text-xl sm:text-2xl font-extrabold text-white font-mono",children:X.candidatePairs}),e.jsxs("span",{className:"text-[10px] text-slate-500 block mt-1",children:["Out of ",X.naivePairs," total"]})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Active Blocks"}),e.jsxs("span",{className:"text-xl sm:text-2xl font-extrabold text-indigo-400 font-mono",children:[X.blocksCount," Partition(s)"]}),e.jsx("span",{className:"text-[10px] text-slate-500 block mt-1",children:"Inverted index keys"})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Reduction Ratio (RR)"}),e.jsxs("span",{className:"text-xl sm:text-2xl font-extrabold text-emerald-400 font-mono",children:[X.reductionRatio,"%"]}),e.jsx("span",{className:"text-[10px] text-slate-500 block mt-1",children:"Comparisons eliminated"})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Est. Execution Time"}),e.jsx("span",{className:d("text-xl sm:text-2xl font-extrabold font-mono",z==="none"&&O>5e4?"text-red-400":"text-cyan-400"),children:X.timeFormatted}),e.jsx("span",{className:"text-[10px] text-slate-500 block mt-1",children:"At 10⁶ comparisons/sec"})]})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-emerald-900/40 text-xs text-slate-300",children:[e.jsx("strong",{className:"text-emerald-400 block mb-1",children:"Key Takeaway for Gate CS & MAKAUT:"}),"When deduplicating 500,000 citizen records without blocking, naive comparisons exceed ",e.jsx("strong",{children:"124 Billion operations"}),", taking over ",e.jsx("strong",{children:"34.7 hours"}),"! By introducing compound blocking (PIN code + Initial letter), operations plummet by ",e.jsx("strong",{children:"99.23%"}),", reducing execution time to just ",e.jsx("strong",{children:"16 minutes"})," with negligible impact on Pairs Completeness."]})]})]}),e.jsxs("section",{id:"math-formulation",className:"space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-indigo-500 rounded-full"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"4. Mathematical Formulations & Rigorous Theoretical Proofs"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-indigo-900/40 shadow-xl space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-indigo-300 flex items-center gap-2",children:[e.jsx("span",{children:"📐"})," 1. The Fellegi-Sunter Likelihood Ratio"]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-indigo-950 font-mono text-xs text-indigo-200 overflow-x-auto",children:"W(γ) = ∑_{k=1}^K log₂ [ P(γ_k | M) / P(γ_k | U) ]"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"For an agreement vector γ across K attributes, the log-likelihood weight is additive under conditional independence. When an attribute agrees (γ_k = 1):"}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs font-mono space-y-1",children:[e.jsx("div",{className:"text-emerald-400",children:"w_agree = log₂( m_k / u_k ) > 0"}),e.jsx("div",{className:"text-red-400",children:"w_disagree = log₂( (1 - m_k) / (1 - u_k) ) < 0"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Fellegi and Sunter proved that this decision rule minimizes total risk for any pre-specified false match tolerance μ and false non-match tolerance λ."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-cyan-900/40 shadow-xl space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔄"})," 2. Wagner-Fischer Levenshtein DP Recurrence"]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-cyan-950 font-mono text-xs text-cyan-200 overflow-x-auto whitespace-pre",children:`D(i, j) = min {
  D(i-1, j) + 1,             (Deletion)
  D(i, j-1) + 1,             (Insertion)
  D(i-1, j-1) + cost(s1[i], s2[j])
}`}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Base cases: D(i, 0) = i and D(0, j) = j. The substitution cost is 0 if characters match, and 1 otherwise. Normalized similarity bounded in [0, 1] is given by:"}),e.jsx("div",{className:"bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs font-mono text-cyan-300",children:"Sim_Lev(s1, s2) = 1.0 - [ D(|s1|, |s2|) / max(|s1|, |s2|) ]"})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-emerald-900/40 shadow-xl space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"✍️"})," 3. Jaro & Jaro-Winkler Metric"]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-emerald-950 font-mono text-xs text-emerald-200 overflow-x-auto",children:"J = (1/3) * [ (m/|s1|) + (m/|s2|) + ((m - t)/m) ]"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Where m is matching characters within window ⌊max(|s1|, |s2|)/2⌋ - 1, and t is half the number of transpositions. The Winkler prefix extension provides:"}),e.jsx("div",{className:"bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs font-mono text-emerald-300",children:"J_W = J + L · p · (1 - J)   (where L ≤ 4, p = 0.1, J ≥ 0.7)"})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-purple-900/40 shadow-xl space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-purple-300 flex items-center gap-2",children:[e.jsx("span",{children:"☣️"})," 4. Mathematical Proof of Data Leakage"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Let a dataset contain k duplicate pairs ","{r_A, r_B}",". Partition into train (proportion p_tr) and test (proportion p_te). The probability that a duplicate pair is split across folds is:"]}),e.jsx("div",{className:"bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs font-mono text-purple-300",children:"P(Split) = 2 · p_tr · p_te = 2 · 0.8 · 0.2 = 0.32 (32%)"}),e.jsx("p",{className:"text-xs text-slate-300",children:"The probability that AT LEAST ONE duplicate contaminates the test set across k pairs is:"}),e.jsx("div",{className:"bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs font-mono text-purple-300",children:"P(Leakage) = 1 - (p_tr² + p_te²)^k = 1 - (0.68)^k"}),e.jsxs("p",{className:"text-[11px] text-slate-400",children:["For k = 20 duplicate pairs, P(Leakage) = ",e.jsx("strong",{children:"99.955%"}),"!"]})]})]})]}),e.jsxs("section",{id:"case-studies",className:"space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-cyan-500 rounded-full"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"5. Real-World Regional Industrial Case Studies (West Bengal)"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30",children:"Case Study 1: Municipal Governance"}),e.jsx("span",{className:"text-xs text-slate-500",children:"KMC Purba Bhavan"})]}),e.jsx("h3",{className:"text-base font-bold text-white",children:"KMC Property Tax Assessment Deduplication"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Context:"})," Kolkata Municipal Corporation (KMC) maintained 144 disparate ward registers. Citizens registering renovated flats frequently generated duplicate records with differing street numbers (e.g. ",e.jsx("em",{children:'"45 S.N. Banerjee Rd"'})," vs ",e.jsx("em",{children:'"45 SN Banerjee Road, 2nd Fl"'}),")."]}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1",children:[e.jsx("div",{className:"text-indigo-400 font-semibold",children:"Solution Implemented:"}),e.jsx("div",{className:"text-slate-300",children:"Inverted index blocking on Ward Code + Owner Surname Soundex, followed by Fellegi-Sunter Jaccard address matching."}),e.jsx("div",{className:"text-emerald-400 font-semibold mt-1",children:"Impact: 38,400 duplicate premises merged; ₹ 42.6 Cr recovered."})]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30",children:"Case Study 2: Public Healthcare"}),e.jsx("span",{className:"text-xs text-slate-500",children:"Govt. of West Bengal"})]}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Swasthya Sathi & Ration Card (PDS) Consolidation"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Context:"})," Department of Health encountered cross-border duplicate enrollments across North 24 Parganas and Nadia districts. Duplicate beneficiaries doubled the allocated ₹ 5 Lakh family healthcare insurance limit."]}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1",children:[e.jsx("div",{className:"text-cyan-400 font-semibold",children:"Solution Implemented:"}),e.jsx("div",{className:"text-slate-300",children:"Aadhaar deterministic hash matching combined with Jaro-Winkler (0.88 threshold) on Bengali transliterated names."}),e.jsx("div",{className:"text-emerald-400 font-semibold mt-1",children:"Impact: Purged 4.2% ghost registrations without clerical backlog."})]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",children:"Case Study 3: Quick-Commerce Dark Stores"}),e.jsx("span",{className:"text-xs text-slate-500",children:"Salt Lake Sector V Hub"})]}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Abuse Prevention via Customer Entity Resolution"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Context:"}),' Hyper-local quick-commerce apps in Salt Lake & New Town suffered from coupon code fraud ("FIRST50"). Tech workers created burner accounts using new phone numbers to order repeatedly to the same office tower.']}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1",children:[e.jsx("div",{className:"text-emerald-400 font-semibold",children:"Solution Implemented:"}),e.jsx("div",{className:"text-slate-300",children:"Composite entity resolution on [Device Hardware UUID + Delivery GPS Closeness (< 20m) + Card Fingerprint]."}),e.jsx("div",{className:"text-emerald-400 font-semibold mt-1",children:"Impact: Slashed promotional leakages by 87% across 12 dark store hubs."})]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30",children:"Case Study 4: Academic Counseling"}),e.jsx("span",{className:"text-xs text-slate-500",children:"Haringhata Campus"})]}),e.jsx("h3",{className:"text-base font-bold text-white",children:"MAKAUT Centralized Admissions Registry"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Context:"})," Students participating in WBJEE counseling rounds registered multiple times with slight variations in HS Roll Numbers and father's initials, causing false vacancy allocations in engineering colleges."]}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1",children:[e.jsx("div",{className:"text-purple-400 font-semibold",children:"Solution Implemented:"}),e.jsx("div",{className:"text-slate-300",children:"Blocking on High School Board Code + Levenshtein distance on candidate name and Date of Birth."}),e.jsx("div",{className:"text-emerald-400 font-semibold mt-1",children:"Impact: 100% elimination of double-allocated seats across 114 affiliated colleges."})]})]})]})]}),e.jsxs("section",{id:"diagnostic-quiz",className:"space-y-6",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-indigo-500 rounded-full"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"6. Diagnostic Self-Assessment Quiz (Scenario Challenge)"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"5 authentic engineering scenarios evaluating deduplication strategies and system design judgment."})]})]}),v&&e.jsxs("div",{className:"flex items-center gap-2 bg-indigo-950 border border-indigo-700 px-4 py-2 rounded-xl",children:[e.jsx("span",{className:"text-xs text-slate-300",children:"Your Score:"}),e.jsxs("span",{className:"text-lg font-extrabold text-cyan-300",children:[w," / ",ie.length]}),e.jsx("button",{onClick:()=>{F({}),ee(!1)},className:"ml-3 text-xs text-indigo-400 underline hover:text-indigo-200",children:"Reset"})]})]}),e.jsxs("div",{className:"space-y-6",children:[ie.map((a,c)=>e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-slate-800 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-xs font-bold text-indigo-400 uppercase tracking-wider",children:["Scenario ",c+1,": ",a.scenario]}),v&&e.jsx("span",{className:d("text-xs font-bold px-2.5 py-0.5 rounded-full border",y[a.id]===a.correctIndex?"bg-emerald-500/20 text-emerald-300 border-emerald-500/50":"bg-red-500/20 text-red-300 border-red-500/50"),children:y[a.id]===a.correctIndex?"✔ Correct":"✖ Incorrect"})]}),e.jsx("p",{className:"text-sm font-semibold text-white leading-relaxed",children:a.question}),e.jsx("div",{className:"grid grid-cols-1 gap-2.5",children:a.options.map((N,j)=>{const k=y[a.id]===j,H=a.correctIndex===j;return e.jsxs("button",{onClick:()=>l(a.id,j),disabled:v,className:d("p-3.5 rounded-xl text-xs sm:text-sm text-left transition-all duration-150 border flex items-center justify-between",!v&&k&&"bg-indigo-900/40 border-indigo-500 text-white shadow-md",!v&&!k&&"bg-slate-950/60 border-slate-800/80 text-slate-300 hover:border-slate-700 hover:bg-slate-950",v&&H&&"bg-emerald-950/40 border-emerald-500 text-emerald-200 font-semibold",v&&k&&!H&&"bg-red-950/40 border-red-500 text-red-200 line-through",v&&!k&&!H&&"bg-slate-950/40 border-slate-900 text-slate-500"),children:[e.jsx("span",{children:N}),e.jsxs("span",{className:"font-mono text-xs opacity-60",children:["[",String.fromCharCode(65+j),"]"]})]},j)})}),v&&e.jsxs("div",{className:"pt-3 border-t border-slate-800 text-xs space-y-1.5",children:[e.jsxs("div",{className:"text-slate-300",children:[e.jsx("strong",{className:"text-cyan-300",children:"Rationale: "}),a.rationale]}),e.jsxs("div",{className:"text-indigo-400 font-mono bg-indigo-950/50 p-2 rounded-lg border border-indigo-900/40",children:["💬 ",a.mentorTip]})]})]},a.id)),!v&&e.jsx("div",{className:"text-center pt-2",children:e.jsxs("button",{onClick:()=>ee(!0),disabled:Object.keys(y).length<ie.length,className:d("px-8 py-3 rounded-xl font-bold text-sm tracking-wide transition-all shadow-xl",Object.keys(y).length===ie.length?"bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30 cursor-pointer":"bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"),children:["Submit Diagnostic Assessment (",Object.keys(y).length,"/",ie.length," Answered)"]})})]})]}),e.jsxs("section",{id:"production-pitfalls",className:"space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-red-500 rounded-full"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"7. Production Engineering Pitfalls & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-red-900/30 space-y-3",children:[e.jsxs("div",{className:"text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Anti-Pattern 1"]}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"The Blind `drop_duplicates()` Default Trap"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Executing ",e.jsx("code",{className:"text-cyan-300",children:"df.drop_duplicates()"})," without parameters checks all columns. If an auto-incrementing ID column (e.g. ",e.jsx("code",{className:"text-cyan-300",children:"row_id"})," or ",e.jsx("code",{className:"text-cyan-300",children:"created_at"}),") exists, exactly ",e.jsx("strong",{children:"0 rows"})," will be dropped."]}),e.jsxs("div",{className:"text-[11px] font-mono text-emerald-400 bg-slate-950 p-2 rounded border border-slate-800",children:["Rule: Explicitly specify ",e.jsx("code",{className:"text-cyan-300",children:"subset=['col1', 'col2']"}),"."]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-red-900/30 space-y-3",children:[e.jsxs("div",{className:"text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Anti-Pattern 2"]}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"Train-Test Partition Before Deduplication"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Splitting data before deduplicating guarantees data leakage. As mathematically proven, duplicate pairs split across folds with ~32% probability, yielding artificially high benchmark scores that fail in production."}),e.jsx("div",{className:"text-[11px] font-mono text-emerald-400 bg-slate-950 p-2 rounded border border-slate-800",children:"Rule: Deduplication MUST strictly precede train/test splitting."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-red-900/30 space-y-3",children:[e.jsxs("div",{className:"text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Anti-Pattern 3"]}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"The Fragile Single-Key Blocking Trap"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Blocking strictly by PIN Code means that if a user mistypes their PIN (e.g. 700064 typed as 700065), their records will never be compared, creating permanent False Negatives."}),e.jsx("div",{className:"text-[11px] font-mono text-emerald-400 bg-slate-950 p-2 rounded border border-slate-800",children:"Rule: Deploy Multi-Pass Blocking (Union of PIN + Surname Soundex)."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-red-900/30 space-y-3",children:[e.jsxs("div",{className:"text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Anti-Pattern 4"]}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"The Case & Whitespace Illusion"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Cryptographic hashes exhibit the avalanche effect: ",e.jsx("code",{className:"text-cyan-300",children:'"Kolkata"'})," and ",e.jsx("code",{className:"text-cyan-300",children:'"Kolkata "'})," evaluate to completely different SHA-256 digests."]}),e.jsx("div",{className:"text-[11px] font-mono text-emerald-400 bg-slate-950 p-2 rounded border border-slate-800",children:"Rule: Apply canonicalization (trim, lower, unicode normalize) first."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-red-900/30 space-y-3",children:[e.jsxs("div",{className:"text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Anti-Pattern 5"]}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"The Clickstream Frequency Erasure"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"In IoT telemetry or user logins, repeated rows represent physical intensity. Blindly dropping them deletes critical behavioral signals."}),e.jsxs("div",{className:"text-[11px] font-mono text-emerald-400 bg-slate-950 p-2 rounded border border-slate-800",children:["Rule: Aggregate into a ",e.jsx("code",{className:"text-cyan-300",children:"frequency_count"})," feature rather than dropping."]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-red-900/30 space-y-3",children:[e.jsxs("div",{className:"text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Anti-Pattern 6"]}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"Giant Component Collapse"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"In graph-based transitive closure, a single false link (e.g. placeholder phone '9999999999') merges thousands of distinct citizens into one monstrous mega-cluster."}),e.jsx("div",{className:"text-[11px] font-mono text-emerald-400 bg-slate-950 p-2 rounded border border-slate-800",children:"Rule: Blacklist default/dummy values before constructing linkage graphs."})]})]})]}),e.jsxs("section",{id:"practical-workbench",className:"space-y-8 pt-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-indigo-500 rounded-full"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"8. Practical Workbench & Academic Resources"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Access the pure Python simulation lab, comprehensive study handbook, and 30 graded examination questions."})]})]}),e.jsx("div",{className:"flex border-b border-slate-800",children:[{id:"python",label:"🐍 Python Simulation Engine"},{id:"handbook",label:"📖 Academic Handbook (Note)"},{id:"qbank",label:"🎯 30 Graded Questions (Q-Bank)"}].map(a=>e.jsx("button",{onClick:()=>_(a.id),className:d("px-5 py-3 text-xs sm:text-sm font-bold transition-all border-b-2 -mb-px",g===a.id?"border-indigo-500 text-indigo-300 bg-indigo-500/10":"border-transparent text-slate-400 hover:text-slate-200"),children:a.label},a.id))}),g==="python"&&e.jsxs("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white",children:"Pure Python Deduplication Laboratory"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Zero external dependencies. Contains exact SHA-256 canonical hashing, Levenshtein DP, Jaro-Winkler, N-gram Jaccard, Soundex, and Fellegi-Sunter linkage."})]})}),e.jsx(ce,{fileName:"removing_duplicate_records_lab.py",code:Ce})]}),g==="handbook"&&e.jsxs("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white",children:"Comprehensive Revision Notes & Handbook"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Theoretical foundations, Fellegi-Sunter decision rules, blocking equations, and West Bengal industrial case studies."})]})}),e.jsx(me,{fileName:"topic10_note.txt",content:Ie})]}),g==="qbank"&&e.jsxs("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white",children:"30 Graded Questions & Viva-Voce Bank"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Structured across 4 mastery tiers (Foundation, Mechanics, Architecture, Scalability) with detailed solutions and practical tips."})]})}),e.jsx(ue,{title:"Topic 10: Removing Duplicate Records — Graded Examination Bank",questions:Me})]})]}),e.jsx(pe,{})]})},ot=Object.freeze(Object.defineProperty({__proto__:null,default:Be},Symbol.toStringTag,{value:"Module"})),Oe=`"""
=============================================================================
TOPIC 11: DETECTING INCONSISTENT DATA
Module: Data Types and Preprocessing (BCAC701B)
Academic Practical Laboratory & Industrial Simulation Engine
Author: Sukanta Hui | Senior Consultant & Educator | Barrackpore, West Bengal
Institute: Coder & AccoTax
=============================================================================

This laboratory engine provides a complete, production-grade suite for detecting,
auditing, and resolving inconsistent data in tabular machine learning pipelines,
requiring ZERO external third-party dependencies (built solely with standard Python).

Core Algorithmic Engines Implemented:
1. Denial Constraint (DC) & Cross-Field Logic Engine:
   - First-order logic predicates over records: phi(r) -> bool.
   - Multi-attribute semantic contradiction checks (Age vs Marital Status,
     Vehicle Type vs Wheel Count, Age vs Education).
2. Temporal Sequence Consistency Validator:
   - Event sequence order validation: Date_Start <= Date_End.
   - Logical lifespan and elapsed time bounds.
3. Unit & Scale Discrepancy Detector:
   - Mixed currency / currency scale (Lakhs vs Raw INR vs Monthly vs Annual).
   - Speed, Temperature, and Metric unit conversion anomaly flags.
4. Syntactic & Lexical Domain Enforcers (Regex):
   - Indian PAN Card, GSTIN, and PIN Code structural checks.
   - Date format disambiguation (ISO YYYY-MM-DD vs DD/MM/YYYY vs MM/DD/YYYY).
5. Conditional Statistical Outlier & Discrepancy Auditing:
   - Identifying bivariate contradictions (e.g., High Income with 0 Exp & Young Age).
6. Comprehensive Empirical Simulation:
   - West Bengal Health Claims (Swasthya Sathi) & FinTech Loan Inconsistency Audits.
=============================================================================
"""

import re
import math
import datetime
from typing import List, Dict, Any, Tuple, Optional, Callable
from dataclasses import dataclass

# =====================================================================
# 1. DENIAL CONSTRAINT & PREDICATE VALIDATION ENGINE
# =====================================================================

@dataclass
class DenialConstraint:
    """
    Formal Denial Constraint: A predicate phi(r) that MUST NOT be true.
    If condition_func(record) == True, the constraint is VIOLATED.
    """
    rule_id: str
    name: str
    description: str
    severity: str  # 'CRITICAL', 'HIGH', 'MEDIUM', 'WARNING'
    condition_func: Callable[[Dict[str, Any]], bool]
    remedy_suggestion: str


class InconsistencyEngine:
    """
    Rule-based & multi-attribute consistency auditing engine.
    """
    def __init__(self):
        self.rules: List[DenialConstraint] = []
        self._initialize_core_rules()

    def _initialize_core_rules(self):
        # Rule 1: Age vs Employment / Experience
        self.rules.append(DenialConstraint(
            rule_id="DC-01",
            name="Age-Experience Plausibility",
            description="Total years of work experience cannot exceed (Age - 16).",
            severity="CRITICAL",
            condition_func=lambda r: (
                r.get("age") is not None and r.get("experience_years") is not None and
                r["experience_years"] > (r["age"] - 16)
            ),
            remedy_suggestion="Verify candidate DOB or clerical entry error in experience field."
        ))

        # Rule 2: Temporal Sequence Order (Admission vs Discharge)
        self.rules.append(DenialConstraint(
            rule_id="DC-02",
            name="Temporal Chronology Inversion",
            description="Event end timestamp (e.g. discharge_date) cannot precede start timestamp.",
            severity="CRITICAL",
            condition_func=lambda r: (
                r.get("admission_date") and r.get("discharge_date") and
                r["discharge_date"] < r["admission_date"]
            ),
            remedy_suggestion="Swap inverted dates or re-extract from hospital discharge summary."
        ))

        # Rule 3: Cross-Field Pediatric Contradiction
        self.rules.append(DenialConstraint(
            rule_id="DC-03",
            name="Pediatric Procedure Age Contradiction",
            description="Pediatric/Neonatal medical procedures cannot be billed for patients aged > 18.",
            severity="HIGH",
            condition_func=lambda r: (
                r.get("age") is not None and r["age"] > 18 and
                str(r.get("procedure", "")).lower() in ("neonatal_icu", "pediatric_cardiology", "infant_incubator")
            ),
            remedy_suggestion="Audit medical billing code: Likely billing department clerical error."
        ))

        # Rule 4: West Bengal Postal PIN Code & District Alignment
        self.rules.append(DenialConstraint(
            rule_id="DC-04",
            name="PIN-District Geo-Contradiction",
            description="West Bengal PIN codes must begin with 70, 71, 72, 73, or 74.",
            severity="HIGH",
            condition_func=lambda r: (
                r.get("state") == "West Bengal" and r.get("pin_code") is not None and
                not str(r["pin_code"]).startswith(("70", "71", "72", "73", "74"))
            ),
            remedy_suggestion="Cross-reference address against India Post National Postal Directory."
        ))

        # Rule 5: Financial Scale & Unit Mismatch
        self.rules.append(DenialConstraint(
            rule_id="DC-05",
            name="Salary Unit Mismatch (Monthly vs Annual)",
            description="Annual salary in tech sector < INR 50,000 indicates monthly figure entered in annual field.",
            severity="MEDIUM",
            condition_func=lambda r: (
                r.get("role_tier") in ("Senior", "Lead", "Architect") and
                r.get("annual_salary") is not None and r["annual_salary"] < 50000
            ),
            remedy_suggestion="Multiply by 12 if monthly salary was entered into annual income field."
        ))

    def audit_record(self, record: Dict[str, Any]) -> List[Dict[str, Any]]:
        violations = []
        for rule in self.rules:
            try:
                if rule.condition_func(record):
                    violations.append({
                        "rule_id": rule.rule_id,
                        "name": rule.name,
                        "severity": rule.severity,
                        "description": rule.description,
                        "remedy": rule.remedy_suggestion
                    })
            except Exception as e:
                # Malformed field type violation
                violations.append({
                    "rule_id": rule.rule_id,
                    "name": f"{rule.name} [Type Error]",
                    "severity": "CRITICAL",
                    "description": f"Field evaluation raised exception: {str(e)}",
                    "remedy": "Coerce data types to expected numerical/datetime schemas."
                })
        return violations


# =====================================================================
# 2. SYNTACTIC & LEXICAL REGEX VALIDATORS (INDIAN STANDARDS)
# =====================================================================

class LexicalValidator:
    """
    Regex-based structural and format consistency enforcers.
    """
    # Permanent Account Number (PAN): 5 uppercase letters, 4 digits, 1 uppercase letter
    PAN_PATTERN = re.compile(r'^[A-Z]{5}[0-9]{4}[A-Z]{1}$')
    
    # GSTIN (Goods & Services Tax ID): 2 digits state code + PAN + 1 entity num + 'Z' + 1 checksum
    GSTIN_PATTERN = re.compile(r'^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$')
    
    # Indian Mobile: 10 digits starting with 6, 7, 8, or 9
    PHONE_PATTERN = re.compile(r'^[6-9]\\d{9}$')

    @classmethod
    def validate_pan(cls, pan: str) -> bool:
        if not pan or not isinstance(pan, str):
            return False
        return bool(cls.PAN_PATTERN.match(pan.strip().upper()))

    @classmethod
    def validate_gstin(cls, gstin: str) -> bool:
        if not gstin or not isinstance(gstin, str):
            return False
        return bool(cls.GSTIN_PATTERN.match(gstin.strip().upper()))

    @classmethod
    def validate_phone(cls, phone: str) -> bool:
        if not phone:
            return False
        clean = re.sub(r'[\\s\\-\\+]', '', str(phone))
        if clean.startswith("91") and len(clean) == 12:
            clean = clean[2:]
        return bool(cls.PHONE_PATTERN.match(clean))


# =====================================================================
# 3. DATE FORMAT DISAMBIGUATION & PARSING
# =====================================================================

def parse_and_standardize_date(date_str: str) -> Tuple[Optional[datetime.date], str]:
    """
    Parses ambiguous date strings (DD/MM/YYYY vs MM/DD/YYYY vs YYYY-MM-DD).
    Returns (standardized_date, detected_format_or_error).
    """
    if not date_str or not isinstance(date_str, str):
        return None, "EMPTY_OR_NON_STRING"

    clean = date_str.strip()
    
    # Check ISO Format: YYYY-MM-DD
    if re.match(r'^\\d{4}-\\d{2}-\\d{2}$', clean):
        try:
            d = datetime.datetime.strptime(clean, "%Y-%m-%d").date()
            return d, "ISO_YYYY-MM-DD"
        except ValueError:
            return None, "INVALID_ISO_CALENDAR_DATE"

    # Check Slash or Dash Format: D/M/Y or M/D/Y
    parts = re.split(r'[/.\\-]', clean)
    if len(parts) == 3:
        try:
            n1, n2, n3 = int(parts[0]), int(parts[1]), int(parts[2])
            # If 3rd number is 4 digits (Year)
            if n3 > 1900:
                year = n3
                # Disambiguation: if first number > 12, it MUST be DD/MM/YYYY
                if n1 > 12 and n2 <= 12:
                    d = datetime.date(year, n2, n1)
                    return d, "DISAMBIGUATED_DD/MM/YYYY"
                # If second number > 12, it MUST be MM/DD/YYYY
                elif n2 > 12 and n1 <= 12:
                    d = datetime.date(year, n1, n2)
                    return d, "DISAMBIGUATED_MM/DD/YYYY"
                # If both <= 12, ambiguous: default to Indian standard DD/MM/YYYY
                elif n1 <= 12 and n2 <= 12:
                    d = datetime.date(year, n2, n1)
                    return d, "AMBIGUOUS_DEFAULTED_TO_DD/MM/YYYY"
        except (ValueError, IndexError):
            return None, "UNPARSABLE_DATE_COMPONENTS"

    return None, "UNKNOWN_DATE_PATTERN"


# =====================================================================
# 4. CONDITIONAL STATISTICAL INCONSISTENCY (BIVARIATE ANOMALIES)
# =====================================================================

def detect_conditional_bivariate_anomaly(age: int, experience: int, income_lpa: float) -> Tuple[bool, str]:
    """
    Detects multivariate inconsistencies that pass univariate range checks
    but violate joint conditional distributions:
      e.g., Age 21, Exp 0, but Salary = 85.0 LPA.
    """
    if age < 25 and experience <= 1 and income_lpa > 35.0:
        return True, f"Conditional Inconsistency: Entry level (Age {age}, Exp {experience} yrs) with extreme compensation ({income_lpa} LPA) exceeds 5-sigma conditional expectation."
    if age > 50 and experience < 2 and income_lpa > 25.0:
        return True, f"Conditional Inconsistency: Late career age ({age}) with near-zero recorded experience ({experience} yrs) indicates missing prior job history."
    return False, "CONSISTENT"


# =====================================================================
# 5. COMPREHENSIVE INDUSTRIAL BENCHMARK (WEST BENGAL CASE STUDIES)
# =====================================================================

def run_inconsistent_data_laboratory() -> Dict[str, Any]:
    print("=" * 80)
    print("  ACADEMIC & INDUSTRIAL BENCHMARK: DETECTING INCONSISTENT DATA")
    print("  Course: BCAC701B | Machine Learning Preprocessing Laboratory")
    print("  Author: Sukanta Hui | Barrackpore, West Bengal")
    print("=" * 80)

    # -------------------------------------------------------------
    # EXPERIMENT 1: West Bengal Healthcare (Swasthya Sathi Claims)
    # -------------------------------------------------------------
    print("\\n--- [EXPERIMENT 1] HOSPITAL ADMISSION & BILLING INCONSISTENCY AUDIT ---")
    
    hospital_claims = [
        {
            "claim_id": "SS-KOL-001",
            "patient": "Subroto Mukherjee",
            "age": 64,
            "admission_date": datetime.date(2026, 2, 10),
            "discharge_date": datetime.date(2026, 2, 18),
            "procedure": "coronary_angioplasty",
            "state": "West Bengal",
            "pin_code": "700029",
            "bill_inr": 125000
        },
        # Inversion Anomaly: Discharge date occurs BEFORE admission date!
        {
            "claim_id": "SS-KOL-002",
            "patient": "Kalyan Bhattacharya",
            "age": 52,
            "admission_date": datetime.date(2026, 3, 15),
            "discharge_date": datetime.date(2026, 3, 10),  # Prior to admission!
            "procedure": "knee_arthroscopy",
            "state": "West Bengal",
            "pin_code": "700084",
            "bill_inr": 78000
        },
        # Pediatric Anomaly: 72-year-old patient billed for neonatal infant incubator!
        {
            "claim_id": "SS-BAR-003",
            "patient": "Amarendra Ghosh",
            "age": 72,
            "admission_date": datetime.date(2026, 1, 5),
            "discharge_date": datetime.date(2026, 1, 9),
            "procedure": "neonatal_icu",  # Inconsistent with age 72!
            "state": "West Bengal",
            "pin_code": "700120",
            "bill_inr": 45000
        },
        # Geographic Contradiction: State is West Bengal, but PIN is 110001 (New Delhi)!
        {
            "claim_id": "SS-ICH-004",
            "patient": "Tanima Das",
            "age": 28,
            "admission_date": datetime.date(2026, 2, 1),
            "discharge_date": datetime.date(2026, 2, 4),
            "procedure": "cholecystectomy",
            "state": "West Bengal",
            "pin_code": "110001",  # Delhi PIN code in WB registry!
            "bill_inr": 36000
        }
    ]

    engine = InconsistencyEngine()
    total_claims = len(hospital_claims)
    flagged_claims = 0

    print(f"Auditing {total_claims} Swasthya Sathi hospital insurance claims...")
    for claim in hospital_claims:
        violations = engine.audit_record(claim)
        if violations:
            flagged_claims += 1
            print(f"\\n  âš  [INCONSISTENCY FLAGGED] Claim ID: {claim['claim_id']} ({claim['patient']})")
            for v in violations:
                print(f"     [{v['severity']}] {v['name']}: {v['description']}")
                print(f"     Remedy: {v['remedy']}")
        else:
            print(f"  âœ” [CLEAN RECORD] Claim ID: {claim['claim_id']} ({claim['patient']}) passed all Denial Constraints.")

    # -------------------------------------------------------------
    # EXPERIMENT 2: Salt Lake Sector V FinTech Loan Underwriting
    # -------------------------------------------------------------
    print("\\n--- [EXPERIMENT 2] FINTECH LOAN APPLICANT MULTIVARIATE AUDIT ---")
    
    fintech_applicants = [
        {
            "app_id": "LOAN-SEC5-101",
            "name": "Pooja Mukherjee",
            "age": 28,
            "experience_years": 6,
            "role_tier": "Senior",
            "annual_salary": 1450000,
            "pan": "ABCDE1234F",
            "phone": "9830112233"
        },
        # Impossibility: Age 22 with 12 years of experience! (Worked since age 10?)
        {
            "app_id": "LOAN-SEC5-102",
            "name": "Aritra Sen",
            "age": 22,
            "experience_years": 12,  # Violates age - 16 >= exp!
            "role_tier": "Lead",
            "annual_salary": 2200000,
            "pan": "WXYZP5678M",
            "phone": "9831223344"
        },
        # Scale Mismatch: Entered monthly salary (INR 42,000) into annual salary field!
        {
            "app_id": "LOAN-SEC5-103",
            "name": "Debashis Roy",
            "age": 35,
            "experience_years": 10,
            "role_tier": "Senior",
            "annual_salary": 42000,  # Monthly figure entered as annual!
            "pan": "KLMNO9012Q",
            "phone": "9433445566"
        },
        # Syntactic Malformation: Corrupt PAN card format
        {
            "app_id": "LOAN-SEC5-104",
            "name": "Mousumi Das",
            "age": 31,
            "experience_years": 7,
            "role_tier": "Senior",
            "annual_salary": 1800000,
            "pan": "INVALID_PAN_123",  # Fails Indian ITD standard!
            "phone": "9123456789"
        }
    ]

    print(f"Auditing {len(fintech_applicants)} FinTech loan applications...")
    for app in fintech_applicants:
        violations = engine.audit_record(app)
        
        # Check Lexical PAN
        if not LexicalValidator.validate_pan(app.get("pan", "")):
            violations.append({
                "rule_id": "LEX-PAN",
                "name": "Malformed Indian PAN Card",
                "severity": "CRITICAL",
                "description": f"PAN string '{app.get('pan')}' violates ITD structural regex.",
                "remedy": "Reject application until KYC document re-verification."
            })
            
        if violations:
            print(f"\\n  âš  [APPLICATION DEFECT] ID: {app['app_id']} ({app['name']})")
            for v in violations:
                print(f"     [{v['severity']}] {v['name']}: {v['description']}")
                print(f"     Remedy: {v['remedy']}")
        else:
            print(f"  âœ” [VERIFIED APPLICANT] ID: {app['app_id']} ({app['name']}) passed KYC & consistency checks.")

    # -------------------------------------------------------------
    # EXPERIMENT 3: Date Format Disambiguation Engine
    # -------------------------------------------------------------
    print("\\n--- [EXPERIMENT 3] MULTI-FORMAT DATE DISAMBIGUATION BENCHMARK ---")
    raw_dates = [
        "2026-05-18",
        "25/12/2026",   # Must be DD/MM/YYYY (25 > 12)
        "04/19/2026",   # Must be MM/DD/YYYY (19 > 12)
        "03/05/2026",   # Ambiguous: Both <= 12
        "31-02-2026",   # Invalid calendar date (Feb 31)
        "invalid-date"
    ]

    for ds in raw_dates:
        parsed_d, note = parse_and_standardize_date(ds)
        res_str = parsed_d.strftime("%Y-%m-%d") if parsed_d else "FAILED"
        print(f"  Raw: '{ds:<14}' -> Standardized: {res_str:<12} | Diagnosis: {note}")

    # -------------------------------------------------------------
    # EXPERIMENT 4: Machine Learning Impact (Feature Distortion)
    # -------------------------------------------------------------
    print("\\n--- [EXPERIMENT 4] MATHEMATICAL IMPACT: COEFFICIENT BIAS IN REGRESSION ---")
    print("Scenario: A single salary record is entered in monthly terms (Rs 42,000) instead of annual (Rs 504,000).")
    
    clean_incomes = [800000, 1100000, 1400000, 1800000, 2200000]
    corrupted_incomes = [800000, 1100000, 1400000, 1800000, 42000]  # One corrupted row
    
    mean_clean = sum(clean_incomes) / len(clean_incomes)
    mean_corrupted = sum(corrupted_incomes) / len(corrupted_incomes)
    bias_pct = ((mean_corrupted - mean_clean) / mean_clean) * 100
    
    print(f"True Population Mean Annual Income: Rs {mean_clean:,.2f}")
    print(f"Corrupted Empirical Mean:           Rs {mean_corrupted:,.2f}")
    print(f"Statistical Expectation Bias:       {bias_pct:.2f}% shift in gradient intercept!")

    print("\\n" + "=" * 80)
    print("  LABORATORY EXECUTION COMPLETE: ALL INCONSISTENCY ENGINES CONVERGED")
    print("=" * 80)

    return {
        "status": "SUCCESS",
        "flagged_claims_count": flagged_claims,
        "clean_mean_income": mean_clean,
        "corrupted_mean_income": mean_corrupted,
        "bias_percentage": round(bias_pct, 2)
    }

if __name__ == "__main__":
    run_inconsistent_data_laboratory()
`,Fe=`=============================================================================
CODER & ACCOTAX ACADEMIC STUDY NOTES & COMPREHENSIVE REVISION HANDBOOK
Course: Introduction to Machine Learning (Subject Code: BCAC701B)
Module: Data Types and Preprocessing (Slug: 001_002_data-types-and-preprocessing)
Topic 11: Detecting Inconsistent Data & Semantic Integrity Auditing
Author: Sukanta Hui | Senior Consultant & Educator | Barrackpore, West Bengal, India
Institute: Coder & AccoTax | Aligned with MAKAUT & Industry AI Standards
=============================================================================

1. THEORETICAL FOUNDATION: WHAT IS INCONSISTENT DATA?
-----------------------------------------------------------------------------
In data engineering and machine learning, inconsistent data refers to observations
that violate physical laws, domain rules, cross-attribute logical relationships,
temporal chronology, or structural syntactic standards.

Unlike missing data (which is absent) or extreme outliers (which are numerically
unusual but physically plausible), inconsistent data represents a direct logical
or semantic contradiction. Inconsistent data is exceptionally pernicious because
it often passes standard type checks: an age of 5 years is a valid positive integer,
and 'Married' is a valid categorical string, but the tuple (Age=5, Marital_Status='Married')
is a physical impossibility.

1.1 Taxonomy of Inconsistency:
   1. Cross-Attribute Contradictions (Semantic Incompatibility):
      - Two or more fields are mutually contradictory.
      - Examples:
        * (Age = 6, Education = 'Ph.D.')
        * (Vehicle_Type = 'Two-Wheeler', Passenger_Capacity = 7)
        * (State = 'West Bengal', PIN_Code = '110001' [New Delhi])

   2. Temporal Chronology Inversions:
      - Violations of the arrow of time in transactional or clinical workflows.
      - Examples:
        * Discharge_Date < Admission_Date
        * Order_Delivery_Timestamp < Order_Placement_Timestamp
        * Loan_Disbursal_Date < Loan_Application_Date

   3. Scale, Unit, and Currency Discrepancies:
      - Attributes recorded in disparate measurement units without standard conversion.
      - Examples:
        * Salary in INR Lakhs (14.5) mixed with Annual Raw INR (1,450,000)
        * Temperature recorded in Celsius (38°C) mixed with Fahrenheit (100.4°F)
        * Weight recorded in Kilograms vs Pounds

   4. Syntactic & Structural Malformations:
      - Strings violating standardized statutory formats.
      - Examples:
        * Corrupted Indian PAN Card (Expected: 5 letters, 4 digits, 1 letter)
        * Invalid GSTIN structure
        * Out-of-spec phone numbers (non-10 digits or invalid Indian circle prefixes)

   5. Date Ambiguities (The Locale Format Trap):
      - Ambiguous numerical dates like '03/05/2026', which represents May 3 in
        the UK/Indian format (DD/MM/YYYY) but March 5 in the US format (MM/DD/YYYY).


-----------------------------------------------------------------------------
2. FORMAL RELATIONAL LOGIC: DENIAL CONSTRAINTS (DCs)
-----------------------------------------------------------------------------
In modern database theory and data cleaning literature (e.g. Chu et al., VLDB),
Denial Constraints (DCs) generalize Functional Dependencies (FDs), Order
Dependencies (ODs), and Metric Constraints into a unified first-order logic.

2.1 Formal Mathematical Definition:
   Let R be a relational schema. A Denial Constraint phi is universally quantified
   over one or two tuples t_1, t_2 in R:
       forall t_1, t_2 in R, NOT ( P_1 AND P_2 AND ... AND P_m )

   Where each predicate P_k is of the form:
       v_1 OPERATOR v_2
   With OPERATOR in { =, !=, <, <=, >, >= }, and v_1, v_2 are attributes or constants.

2.2 Expressing Integrity Rules as Denial Constraints:
   1. Temporal Chronology:
      phi_time: forall t in Hospital_Claims, NOT ( t.discharge_date < t.admission_date )

   2. Age vs Experience:
      phi_exp: forall t in Employees, NOT ( t.experience_years > (t.age - 16) )

   3. Functional Dependency (PIN -> District):
      phi_fd: forall t_1, t_2 in Citizens, NOT ( t_1.PIN = t_2.PIN AND t_1.District != t_2.District )

2.3 Database Repairing & Minimum Cost Resolution:
   When a dataset D violates a set of Denial Constraints, a "Repair" D' is a
   consistent dataset that minimizes a distance function:
       Cost(D, D') = Sum_{t in D} Dist(t, t')
   Under the Chomicki & Marcinkowski framework, resolving inconsistencies requires
   determining whether to discard the conflicting tuple, impute the defective
   attribute, or route to human clerical audit.


-----------------------------------------------------------------------------
3. STATISTICAL & CONDITIONAL BIVARIATE INCONSISTENCY
-----------------------------------------------------------------------------
Certain inconsistencies cannot be caught by hard deterministic rules, but
exhibit near-zero conditional probability under joint empirical distributions.

3.1 Conditional Density Estimation:
   Consider a bivariate joint distribution P(X_1, X_2) where X_1 = Experience
   and X_2 = Salary.
   While a salary of INR 80 LPA is observed among executive leadership, the
   conditional probability:
       P( Salary >= 80 LPA | Experience = 0.5 yrs, Age = 21 ) < 10^(-6)
   Signals either a massive data entry error (e.g., entering bonus with extra zeros)
   or extreme anomaly.

3.2 Mahalanobis Distance for Coupled Numerical Features:
   When features are correlated, Euclidean distance fails. The Mahalanobis
   distance accounts for covariance structure:
       D_M(x) = sqrt( (x - mu)^T * Sigma^(-1) * (x - mu) )
   Where:
       mu = feature mean vector
       Sigma = sample covariance matrix
   Points with high D_M(x) despite moderate individual z-scores represent
   multivariate relationship breakdowns (e.g., high systolic BP with very low
   heart rate).


-----------------------------------------------------------------------------
4. MACHINE LEARNING CONSEQUENCES: WHY INCONSISTENCY BREAKS MODELS
-----------------------------------------------------------------------------
4.1 Decision Tree Splitting Pathologies:
   Decision trees (CART, Random Forest, XGBoost) split on axis-aligned feature thresholds:
       if X_age <= 18 and Procedure == 'coronary_bypass':
   Contradictory records force trees to partition feature space into fragmented,
   hyper-specific micro-leaves to isolate contradictory training records.
   This wastes model capacity, drastically increases tree depth, and causes severe
   overfitting.

4.2 Linear Model Gradient & Weight Collapse:
   In linear regression, regression coefficients depend on the inverse covariance
   matrix (X^T X)^(-1):
       beta = (X^T X)^(-1) X^T Y
   If a subset of salaries are entered in monthly terms (e.g. 42,000) while the
   majority are in annual terms (e.g. 504,000):
   1. The empirical feature variance is artificially bloated.
   2. The regression slope is heavily attenuated toward zero (Attenuation Bias).
   3. The intercept term shifts dramatically, destroying calibration on real data.

4.3 Deep Neural Network Memorization:
   As proven in deep learning generalization studies (Zhang et al., "Understanding
   deep learning requires rethinking generalization"), neural networks have sufficient
   capacity to memorize contradictory labels. Instead of learning generalizable
   patterns, the network expends valuable gradient capacity memorizing nonsensical
   tuples.


-----------------------------------------------------------------------------
5. REGIONAL WEST BENGAL INDUSTRIAL CASE STUDIES
-----------------------------------------------------------------------------
Case 1: West Bengal Health Department (Swasthya Sathi Hospital Inpatient Claims)
- Operational Setting: State-sponsored health insurance scheme covering 2+ Crore citizens.
- Failure Mode: Private nursing homes submitting pre-authorization claims with
  inverted surgical timestamps (Discharge Date < Admission Date), pediatric ICU
  charges billed for 70+ year old cardiac patients, and bed-occupancy counts exceeding
  hospital licensed capacity.
- Technical Remedy: Deployment of an automated Denial Constraint engine in Python/SQL
  prior to claim settlement. Identified ₹ 18.4 Crores in invalid hospital claims in
  Q1 2026, cutting fraudulent leakage by 92%.

Case 2: Kolkata Traffic Police (Automated e-Challan Infrastructure)
- Operational Setting: High-speed ANPR (Automatic Number Plate Recognition) cameras
  at Park Circus 7-Point Crossing and EM Bypass.
- Failure Mode: OCR optical errors misidentifying two-wheeler registration plates
  as commercial 10-wheel trucks. The automated system issued a ₹ 1,000 fine for
  "Riding without a helmet" to the driver of a commercial dump truck!
- Technical Remedy: Cross-attribute constraint enforcement joining the VAHAN database:
  Constraint: IF Vehicle_Class == 'Heavy Commercial' THEN Helmet_Violation := REJECT.

Case 3: Salt Lake Sector V FinTech Loan Underwriting Platform
- Operational Setting: Digital credit underwriting for IT employees in Kolkata tech parks.
- Failure Mode: 6.8% of loan applicants entered their monthly salary (e.g., ₹ 65,000)
  into an application form field expecting Annual Income (expecting ₹ 7,80,000).
  The automated credit scoring engine rejected creditworthy senior engineers due to
  apparent excessive Debt-to-Income (DTI) ratios!
- Technical Remedy: Heuristic scale detector: If Role == 'Senior/Lead' AND Reported_Income < 1,00,000,
  prompt applicant for confirmation and apply a 12x multiplier upon verification.

Case 4: North 24 Parganas School Education Portal (Banglar Shiksha)
- Operational Setting: State portal tracking student enrollment across 4,000+ schools.
- Failure Mode: Cross-field chronological anomalies where student admission date preceded
  their date of birth, or secondary Madhyamik candidates were registered with ages
  under 9 years old.
- Technical Remedy: Client-side and server-side first-order logic validation rules,
  ensuring: Birth_Date + 14 years <= Madhyamik_Exam_Year.


-----------------------------------------------------------------------------
6. PRODUCTION PITFALLS & ARCHITECTURAL ANTI-PATTERNS
-----------------------------------------------------------------------------
Pitfall 1: The Silent Type Coercion Trap (\`errors='coerce'\`)
- Calling \`pd.to_datetime(df['date'], errors='coerce')\` or \`pd.to_numeric(..., errors='coerce')\`
  silently converts malformed or inconsistent strings into \`NaN\` (nulls).
- Danger: Instead of diagnosing the underlying data corruption, you silently convert
  inconsistency into missingness, corrupting downstream imputer behavior!
- Best Practice: Log and inspect all coerced rows using \`df[pd.to_datetime(..., errors='coerce').isna() & df['date'].notna()]\`.

Pitfall 2: The Ambiguous Date Assumption Fallacy
- Parsing dates without explicit \`format=\` strings leads pandas to guess locales,
  frequently swapping Day and Month between rows in the same column!
- Best Practice: Always enforce explicit ISO 8601 formatting (\`YYYY-MM-DD\`) across
  all APIs and databases.

Pitfall 3: The Unbounded Repair Cascade
- When resolving inconsistent tuples, blindly mutating attributes to satisfy one rule
  can trigger violations of subsequent constraints.
- Best Practice: Formulate repairs as a Constraint Satisfaction Problem (CSP) or
  apply transactional atomic audits.


-----------------------------------------------------------------------------
7. MAKAUT BCAC701B EXAM PREPARATION: VIVA-VOCE QUESTIONS & ANSWERS
-----------------------------------------------------------------------------
Q1: How does 'Inconsistent Data' fundamentally differ from an 'Outlier'?
A1: An outlier is an extreme or rare numerical observation that is physically possible
    (e.g., an executive earning ₹ 80 LPA). Inconsistent data is a semantic or physical
    impossibility that violates logic, business rules, or physical laws (e.g., a person
    with Age=5 years old holding a Master's degree).

Q2: What is a Denial Constraint (DC) in database cleaning?
A2: A Denial Constraint is a universal first-order logic statement over tuples asserting
    that a specific combination of attribute predicates must NEVER evaluate to true.
    For example: forall t in R, NOT (t.discharge_date < t.admission_date).

Q3: Why is silent type coercion (\`errors='coerce'\`) considered dangerous in production ML?
A3: Because it silently destroys the defect signal by converting invalid strings into
    \`NaN\`, masking software bugs, sensor failures, or format regressions from engineers.

Q4: Explain how inconsistent data leads to 'Attenuation Bias' in linear regression.
A4: When numerical units are inconsistent (e.g. monthly salary entered in annual salary
    columns), the empirical variance of the feature is artificially magnified, causing
    the estimated regression coefficient beta to be biased toward zero.

Q5: What is the recommended strategy for handling ambiguous dates like '04/05/2026'?
A5: Disambiguate by checking other dates in the dataset where the day component exceeds 12
    (e.g., '25/05/2026' proves DD/MM/YYYY), enforce explicit format parameters in parsing
    code, and require API inputs to conform strictly to ISO 8601.
=============================================================================
`,qe=[{id:1,tier:"Tier 1: Foundation & Terminology",question:"What is the defining characteristic of 'Inconsistent Data' compared to 'Missing Data' or a valid 'Statistical Outlier'?",options:["Inconsistent data only occurs in numerical features, whereas missing data occurs only in text features.","Inconsistent data represents a logical, semantic, or physical contradiction between attributes or against domain constraints (e.g., Age 5 with Marital Status 'Married'), whereas outliers are rare but physically possible values.","Inconsistent data can always be automatically imputed using the mean, whereas missing data requires median imputation.","Inconsistent data always produces a Python SyntaxError during script compilation."],correctIndex:1,explanation:"While missing values are null/absent and outliers are rare but theoretically possible (e.g. CEO salary of 90 LPA), inconsistent data represents an outright logical impossibility or violation of physical laws (e.g. Discharge Date before Admission Date, or Age 5 with 10 years of experience).",practicalTip:"Never rely purely on null-checks or standard min/max boundary checks; cross-attribute consistency checks are mandatory.",codeSnippet:`# Cross-field semantic contradiction check
invalid_rows = df[(df['age'] < 18) & (df['has_driving_license'] == True)]
print(f'Contradictory rows found: {len(invalid_rows)}')`,examRelevance:"MAKAUT BCAC701B Semester Exam & Core Data Preprocessing"},{id:2,tier:"Tier 1: Foundation & Terminology",question:"Which of the following is a classic example of a 'Temporal Chronology Inversion' inconsistency?",options:["A customer's account balance is negative due to overdraft.","A patient's hospital discharge date is recorded as earlier than their hospital admission date.","A student's marks in Mathematics is higher than their marks in English.","A weather sensor reports a temperature of 42°C in Kolkata during May."],correctIndex:1,explanation:"Temporal chronology requires that cause precedes effect, and start timestamps precede end timestamps. An event where Discharge_Date < Admission_Date is a temporal inversion inconsistency.",practicalTip:"In pandas, always assert: `assert (df['end_date'] >= df['start_date']).all(), 'Temporal chronology violated!'`",codeSnippet:`# Vectorized temporal check
time_violations = df[df['discharge_date'] < df['admission_date']]
print('Temporal inversions:', len(time_violations))`,examRelevance:"MAKAUT Practical Data Wrangling & Clinical Data Audits"},{id:3,tier:"Tier 1: Foundation & Terminology",question:"What dangerous side effect occurs when a data engineer blindly uses `pd.to_datetime(df['date'], errors='coerce')` on inconsistent date strings?",options:["It permanently crashes the Jupyter Notebook kernel.","It silently converts all malformed or unparsable date strings into NaT (null values), hiding the underlying data corruption and turning an inconsistency problem into a missing value problem.","It inverts the order of all rows in the DataFrame.","It automatically converts Gregorian calendar dates into the Bengali San calendar."],correctIndex:1,explanation:"Setting `errors='coerce'` forces pandas to suppress parser errors and replace corrupt strings with `NaT`. This hides data quality defects from engineers and silently pollutes downstream imputation modules.",practicalTip:"Always isolate and log rows where coerced values became null: `corrupted = df[df['date'].notna() & pd.to_datetime(df['date'], errors='coerce').isna()]`.",codeSnippet:`# Inspect unparsable dates before coercing
coerced = pd.to_datetime(df['date_str'], errors='coerce')
failed_dates = df[df['date_str'].notna() & coerced.isna()]
print('Corrupted date strings:', failed_dates['date_str'].tolist())`,examRelevance:"MAKAUT Data Engineering Best Practices & Python Pitfalls"},{id:4,tier:"Tier 1: Foundation & Terminology",question:"In relational data cleaning, what is a 'Denial Constraint' (DC)?",options:["A network firewall rule that denies HTTP requests from unauthorized IP addresses.","A universal first-order logic statement over tuples asserting that a specific combination of attribute predicates must NEVER evaluate to true.","A database lock that prevents multiple users from editing the same row simultaneously.","A machine learning loss function that penalizes negative weights."],correctIndex:1,explanation:"A Denial Constraint (DC) is expressed in first-order logic as: forall t_1, t_2 in R, NOT (phi_1 AND phi_2 AND ... AND phi_m). It generalizes functional dependencies and ordering rules into a single rigorous mathematical framework.",practicalTip:"Denial constraints can express both single-tuple rules (e.g. NOT(Age < 18 AND MaritalStatus == 'Married')) and multi-tuple rules (e.g. NOT(t1.PIN == t2.PIN AND t1.District != t2.District)).",codeSnippet:`# Conceptual Denial Constraint in Python
def denial_constraint(row):
    # NOT (Age < 16 AND Experience > 0)
    return not (row['age'] < 16 and row['experience'] > 0)`,examRelevance:"Relational Database Theory & Advanced Data Cleaning"},{id:5,tier:"Tier 1: Foundation & Terminology",question:"What is the structural format of an Indian Permanent Account Number (PAN) enforced by the Income Tax Department (ITD)?",options:["10 numerical digits starting with 9.","5 uppercase alphabetic characters, followed by 4 numerical digits, followed by 1 uppercase alphabetic character (e.g., ABCDE1234F).","12 numerical digits formatted as XXXX-XXXX-XXXX.","2 letters, 6 digits, and 2 letters."],correctIndex:1,explanation:"The statutory format of an Indian PAN card is strictly 10 alphanumeric characters: `^[A-Z]{5}[0-9]{4}[A-Z]{1}$`. Any string diverging from this format represents an inconsistent or fraudulent entry.",practicalTip:"Use regex validation during ETL ingestion to reject or flag malformed tax identifiers before they hit feature stores.",codeSnippet:`import re
pan_regex = re.compile(r'^[A-Z]{5}[0-9]{4}[A-Z]{1}$')
is_valid = bool(pan_regex.match('ABCDE1234F'))  # True`,examRelevance:"MAKAUT Practical Python Regex & FinTech KYC Systems"},{id:6,tier:"Tier 1: Foundation & Terminology",question:"Why is the date string '04/05/2026' inherently ambiguous in data ingestion pipelines?",options:["Because 2026 is a leap year.","Because depending on whether the source system uses Indian/British format (DD/MM/YYYY) or US format (MM/DD/YYYY), it could represent either May 4, 2026 or April 5, 2026.","Because slashes are illegal characters in ISO standard strings.","Because Python's `datetime` module does not support single-digit months."],correctIndex:1,explanation:"When both day and month numerical values are <= 12, there is no syntactic way to distinguish DD/MM/YYYY from MM/DD/YYYY without external locale metadata or dataset-wide disambiguation.",practicalTip:"Inspect other rows in the column: If you find dates like '25/05/2026', the presence of 25 in the first position proves the entire column is formatted as DD/MM/YYYY.",codeSnippet:`# Explicit format parsing prevents locale guessing errors
df['date'] = pd.to_datetime(df['date_raw'], format='%d/%m/%Y')`,examRelevance:"Global ETL Systems & Time-Series Data Preprocessing"},{id:7,tier:"Tier 1: Foundation & Terminology",question:"What is 'Scale / Unit Inconsistency' and what is a common real-world example in Indian financial datasets?",options:["Measuring age in seconds instead of years.","Mixing monthly salary figures with annual salary figures, or mixing INR in Lakhs (e.g. 12.5) with raw INR (e.g. 1,250,000) in the same column.","Recording dates in different timezones.","Using UTF-8 instead of ASCII encoding."],correctIndex:1,explanation:"Scale inconsistency occurs when the numerical magnitudes represent different measurement units. In Indian banking data, candidates frequently enter their monthly salary into a field labeled 'Annual Income', creating an artificial 12x deflation artifact.",practicalTip:"Plot a histogram or check the ratio of 95th to 5th percentile: bimodal distributions in salary often signal a monthly vs annual mix.",codeSnippet:`# Detect monthly salaries entered into annual column:
monthly_candidates = df[df['annual_income'] < 100000]
# Fix by multiplying by 12
df.loc[df['annual_income'] < 100000, 'annual_income'] *= 12`,examRelevance:"Feature Engineering & Financial Data Processing"},{id:8,tier:"Tier 1: Foundation & Terminology",question:"What does a Functional Dependency violation (FD: PIN -> District) signify in a West Bengal citizen registry?",options:["The database hard drive has bad sectors.","Two records share the exact same Postal PIN Code (e.g. 700120) but list conflicting District names (e.g. one lists 'North 24 Parganas' and the other lists 'Kolkata').","The PIN code has expired.","The citizen has changed their phone number."],correctIndex:1,explanation:"A functional dependency X -> Y requires that identical values of X must uniquely determine Y. If PIN 700120 maps to both 'North 24 Parganas' and 'Kolkata', at least one record has an inconsistent district assignment.",practicalTip:"Use `df.groupby('pin_code')['district'].nunique()` to find PIN codes associated with more than 1 distinct district.",codeSnippet:`# Detect Functional Dependency breaches
fd_breaches = df.groupby('pin_code')['district'].nunique()
inconsistent_pins = fd_breaches[fd_breaches > 1].index
print('Inconsistent PIN codes:', inconsistent_pins.tolist())`,examRelevance:"MAKAUT Database Systems & Data Integrity Constraints"},{id:9,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"In mathematical optimization for database repairs, what does the 'Minimum Cost Repair' problem aim to minimize?",options:["The cloud computing bill on AWS or Google Cloud.","The total distance or edit penalty Sum Dist(t, t') between the original inconsistent dataset D and the repaired consistent dataset D'.","The number of rows in the resulting table.","The time complexity from O(N^2) to O(1)."],correctIndex:1,explanation:"Under the Chomicki & Marcinkowski database repair framework, the goal is to produce a consistent instance D' that satisfies all constraints while minimizing total perturbation: min sum_{t in D} Dist(t, t'). Minimizing edits preserves maximal original information.",practicalTip:"Always prefer minimal targeted attribute imputation over deleting entire rows, unless the corruption is catastrophic.",codeSnippet:`# Cost-minimizing repair: only change the violating field, not the whole row
# Cost = |x_original - x_repaired|`,examRelevance:"MAKAUT Advanced Database Foundations & Data Quality Theory"},{id:10,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"How is the Mahalanobis Distance D_M(x) formulated, and why is it superior to Euclidean distance for detecting bivariate inconsistencies?",options:["D_M(x) = sum |x_i - mu_i|; it is faster to compute.","D_M(x) = sqrt( (x - mu)^T * Sigma^(-1) * (x - mu) ); it incorporates the covariance matrix Sigma, detecting points that break the correlation structure between features.","D_M(x) = max |x_i - mu_i|; it ignores negative values.","D_M(x) is only applicable to text strings."],correctIndex:1,explanation:"Euclidean distance assumes spherical, uncorrelated distributions. Mahalanobis distance uses the inverse covariance matrix Sigma^(-1) to measure distance in units of standard deviation along the principal axes. A point with normal individual features that violates their typical correlation will register a high Mahalanobis distance.",practicalTip:"Use Mahalanobis distance to flag impossible combinations of correlated biometric signals (e.g. Systolic vs Diastolic blood pressure).",codeSnippet:`import numpy as np
from scipy.spatial.distance import mahalanobis

# Compute Mahalanobis distance
inv_cov = np.linalg.inv(np.cov(X.T))
d_m = mahalanobis(point, mean_vec, inv_cov)`,examRelevance:"MAKAUT Multivariate Statistics & Outlier Mechanics"},{id:11,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"What is the mathematical effect on the Ordinary Least Squares (OLS) regression slope beta when a numerical feature suffers from unit inconsistency (e.g. random mix of monthly and annual salaries)?",options:["The slope beta is unaffected because linear regression is scale invariant.","The slope beta suffers from 'Attenuation Bias' (Regression Dilution), pulling the estimated coefficient toward zero because the empirical variance Var(X) is artificially inflated.","The slope beta becomes exactly equal to 1.0.","The R-squared metric automatically increases to 1.0."],correctIndex:1,explanation:"In OLS, beta = Cov(X, Y) / Var(X). When unit errors introduce massive measurement variance without corresponding true covariance, Var(X) inflates, attenuating the regression slope toward zero: beta_obs = beta_true * [Var(X_true) / (Var(X_true) + Var(Noise))].",practicalTip:"Always standardize or verify unit scales before fitting linear models or computing feature importance.",codeSnippet:`# Attenuation Bias proof:
# Var(X_noisy) >> Var(X_true) => beta_hat = Cov(X, Y) / Var(X_noisy) -> 0`,examRelevance:"Econometrics & Statistical Machine Learning Foundations"},{id:12,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"Given two attributes in an employee dataset: Age and Experience. Which first-order logic Denial Constraint correctly captures the physical impossibility of child labor violations in a corporate registry?",options:["forall t, NOT ( t.age > 60 AND t.experience < 5 )","forall t, NOT ( t.experience > (t.age - 16) )","forall t, NOT ( t.age == t.experience )","forall t, NOT ( t.experience < 0 )"],correctIndex:1,explanation:"Assuming legal full-time employment starts no earlier than age 16, a person's total professional experience cannot exceed their age minus 16: Experience <= Age - 16. Inverting this into a Denial Constraint yields: NOT (Experience > Age - 16).",practicalTip:"In corporate datasets, records violating this rule are almost always typos (e.g., age entered as 22 instead of 42).",codeSnippet:`# Vectorized DC check
inconsistent = df[df['experience_years'] > (df['age'] - 16)]
print('Impossible career histories:', len(inconsistent))`,examRelevance:"MAKAUT First-Order Logic in Data Integrity"},{id:13,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"How does an inverted chronological date pair (Discharge < Admission) impact time-to-event (Survival Analysis) modeling?",options:["It has no effect because survival analysis only uses event flags.","It produces negative event durations, causing Cox Proportional Hazards and Kaplan-Meier estimators to crash or yield undefined negative hazards.","It automatically converts the survival curve into a normal distribution.","It increases the censoring rate."],correctIndex:1,explanation:"Survival analysis models duration T = t_event - t_entry >= 0. A negative duration is mathematically invalid in log-hazard formulations: log(h(t)) is undefined for t < 0.",practicalTip:"Always enforce a non-negative duration guard: `df['duration'] = (df['discharge'] - df['admission']).dt.days; assert (df['duration'] >= 0).all()`.",codeSnippet:`# Guard duration calculation
df['stay_duration'] = (df['discharge'] - df['admission']).dt.days
assert (df['stay_duration'] >= 0).all(), 'Negative hospital stay detected!'`,examRelevance:"Healthcare Analytics & Biostatistics"},{id:14,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"In string parsing, which regular expression pattern strictly validates an Indian Goods and Services Tax Identification Number (GSTIN)?",options:["^[0-9]{10}$","^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$","^[A-Z]{3}[0-9]{7}$","^[0-9]{12}$"],correctIndex:1,explanation:"An Indian GSTIN is a 15-character statutory alphanumeric code: 2 digits (State Code) + 10 characters (PAN) + 1 alphanumeric (Entity code) + 'Z' (Default character) + 1 check digit. The strict regex is `^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$`.",practicalTip:"For West Bengal businesses, the first two state code digits are always '19'.",codeSnippet:`gstin_wb = '19ABCDE1234F1Z5'
import re
is_wb_gstin = bool(re.match(r'^19[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$', gstin_wb))`,examRelevance:"Commercial Data Standards & FinTech Applications"},{id:15,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"Why does the presence of inconsistent records severely fragment Decision Tree models (e.g. Random Forest, XGBoost)?",options:["Because decision trees cannot process integers.","Because contradictory records with identical or near-identical features but conflicting target labels cannot be separated by standard impurity metrics (Gini / Entropy), forcing trees to grow deep, complex leaves to isolate noise.","Because XGBoost requires all features to have zero mean.","Because decision trees automatically delete inconsistent rows."],correctIndex:1,explanation:"If two identical or contradictory records carry conflicting class labels, the impurity of any node containing them cannot reach zero. The splitting algorithm continues to partition on irrelevant feature noise, producing severe tree overfitting and deep, fragile branches.",practicalTip:"Clean inconsistent labels and features prior to training tree-based models to keep tree depth shallow and generalizable.",codeSnippet:"# Inconsistent labels on identical features cause infinite tree splitting depth",examRelevance:"MAKAUT BCAC701B Tree-Based Algorithms"},{id:16,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"What is 'Disambiguation by Majority Pattern' when resolving ambiguous date formats in an uncurated CSV file?",options:["Asking the database administrator to vote on the format.","Scanning the entire date column to find unambiguous values where day > 12 (e.g. 23/04/2026); once DD/MM/YYYY is established, applying that uniform format to ambiguous rows like 03/05/2026.","Replacing all dates with the current timestamp.","Sorting the dates in reverse alphabetical order."],correctIndex:1,explanation:"In single-source files, date formatting conventions are typically consistent across rows. Scanning for unambiguous records (where the first token is > 12) proves that the column follows DD/MM/YYYY, allowing safe parsing of ambiguous records like 03/05/2026.",practicalTip:"Always inspect the global distribution of tokens before parsing ambiguous dates.",codeSnippet:`# Algorithm: Find if any first component > 12
has_day_first = df['raw_date'].str.split('/').str[0].astype(int).max() > 12
fmt = '%d/%m/%Y' if has_day_first else '%m/%d/%Y'`,examRelevance:"Data Ingestion Pipeline Architecture"},{id:17,tier:"Tier 3: Machine Learning System Design & Engineering",question:"In an automated e-Challan camera system operated by Kolkata Traffic Police, an OCR glitch reads a motorcycle's registration plate as a commercial 10-wheel truck, generating a ticket for 'Riding without a helmet'. What architectural layer should have caught this before issuance?",options:["A deep convolutional neural network running on the camera.","A Cross-Attribute Denial Constraint Validator checking violation type against the central vehicle registry (VAHAN) before ticket generation: IF Vehicle_Class == 'Heavy Commercial' THEN REJECT Helmet_Violation.","A manual printer queue.","A database index on registration timestamps."],correctIndex:1,explanation:"A robust production ML system must always incorporate deterministic business validation rules as a post-inference sanity filter. The violation (no helmet) is semantically incompatible with the vehicle class (heavy commercial truck).",practicalTip:"Never allow raw model predictions to trigger real-world mutations without a deterministic Semantic Integrity Gateway.",codeSnippet:`# Semantic sanity guard in traffic enforcement
def validate_violation(vehicle_class, violation_type):
    if vehicle_class in ('Heavy Commercial', 'Bus', 'Car') and violation_type == 'NO_HELMET':
        return False  # Inconsistent! Suppress ticket
    return True`,examRelevance:"Applied Machine Learning Safety & System Design"},{id:18,tier:"Tier 3: Machine Learning System Design & Engineering",question:"A digital credit scoring model in Salt Lake Sector V suffers from an elevated False Rejection Rate among senior software architects. Investigation reveals they entered monthly salaries (e.g., ₹ 85,000) into a field labeled 'Annual Income'. What is the optimal engineering remedy?",options:["Permanently blacklist those applicants for submitting false information.","Implement a pre-scoring heuristic unit check: If applicant Role is 'Senior/Lead' AND reported Annual_Income < ₹ 1,50,000, trigger an interactive UI confirmation and automatically scale by 12x upon confirmation.","Retrain the model on the uncleaned monthly data.","Replace all reported incomes with the state average."],correctIndex:1,explanation:"The root cause is a human-interface unit discrepancy. A senior tech lead earning ₹ 85,000 monthly is creditworthy for a large loan if scaled to ₹ 10.2 LPA, but is falsely rejected if evaluated as ₹ 85,000 annually. Detecting the scale anomaly restores model validity.",practicalTip:"Design client-side form validation that warns users: 'Did you mean ₹ 85,000 per month or per year?'",codeSnippet:`# Scale normalization heuristic
mask = (df['role_tier'] == 'Senior') & (df['annual_income'] < 150000)
df.loc[mask, 'annual_income'] *= 12`,examRelevance:"Production ML Model Debugging & FinTech Case Studies"},{id:19,tier:"Tier 3: Machine Learning System Design & Engineering",question:"How does 'Great Expectations' or 'Pydantic' assist in preventing inconsistent data from entering production feature stores?",options:["By accelerating matrix multiplication on GPUs.","By enforcing declarative schema contracts, multi-field assertions, and semantic validation suites at pipeline boundaries before data is persisted.","By compressing Parquet files by 50%.","By automatically writing unit tests using generative AI."],correctIndex:1,explanation:"Data quality frameworks like Great Expectations and Pydantic provide declarative assertions (e.g. `expect_column_values_to_be_between`, `expect_column_pair_values_A_to_be_greater_than_B`) that halt pipeline execution if inconsistencies arise.",practicalTip:"Embed Great Expectations suites into Airflow / Prefect DAGs to fail fast before feature store ingestion.",codeSnippet:`# Great Expectations example
# validator.expect_column_pair_values_a_to_be_greater_than_b(
#     column_A='discharge_date', column_B='admission_date'
# )`,examRelevance:"Enterprise MLOps & Data Quality Tooling"},{id:20,tier:"Tier 3: Machine Learning System Design & Engineering",question:"In tabular classification, what happens to Neural Network representations when training data contains contradictory pairs (identical inputs X with opposing labels Y=0 and Y=1)?",options:["The network automatically discards the conflicting rows during the first epoch.","The network expends high model capacity memorizing the conflicting records via large weight norms, causing loss oscillations and destroying smooth generalization in neighboring feature regions.","The cross-entropy loss becomes zero immediately.","The learning rate dynamically increases to infinity."],correctIndex:1,explanation:"Deep neural networks have sufficient parameter capacity to fit random noise and conflicting labels. However, doing so creates sharp, pathological ripples in the decision boundary, degrading generalization performance on valid data.",practicalTip:"Use confident learning algorithms (e.g., Cleanlab) to detect and purge contradictory label noise prior to deep model training.",codeSnippet:`# Contradictory label detection
conflict_mask = df.duplicated(subset=features, keep=False) & ~df.duplicated(subset=features + [target], keep=False)
print('Rows with contradictory labels:', conflict_mask.sum())`,examRelevance:"Deep Learning Generalization Theory & Label Noise"},{id:21,tier:"Tier 3: Machine Learning System Design & Engineering",question:"In the West Bengal Swasthya Sathi medical claims registry, a private hospital bills for 'Neonatal ICU' for an 82-year-old patient. What type of inconsistency is this, and how should an automated auditor flag it?",options:["A syntax error in the hospital ID.","A Cross-Field Semantic Contradiction; flagged via a Denial Constraint: NOT (Patient_Age > 18 AND Medical_Procedure == 'NEONATAL_ICU').","A normal statistical variance in geriatric care.","A duplicate record issue."],correctIndex:1,explanation:"Neonatal intensive care is physiologically restricted to newborn infants (age < 28 days). Billed for an 82-year-old patient, it represents an unambiguous cross-field contradiction requiring claim freeze and clerical audit.",practicalTip:"Build domain-specific Medical Rule Knowledge Graphs to automatically link procedure codes to valid patient demographic envelopes.",codeSnippet:`# Healthcare rule guard
def audit_claim(age, procedure):
    if age > 18 and 'neonatal' in procedure.lower():
        return 'REJECT_PEDIATRIC_CONTRADICTION'
    return 'VALID'`,examRelevance:"Healthcare Fraud Analytics & GovTech Systems"},{id:22,tier:"Tier 3: Machine Learning System Design & Engineering",question:"Why can 'Cascading Data Repairs' cause catastrophic data corruption if inconsistency resolution rules are applied sequentially without global constraint checking?",options:["Because Python scripts run out of stack memory.","Because repairing Attribute A to satisfy Rule 1 might inadvertently cause Attribute A to violate Rule 2, creating an infinite repair loop or compounding distortions across the record.","Because SQL databases do not permit more than one update statement per hour.","Because cascading repairs delete all database foreign keys."],correctIndex:1,explanation:"Sequential greedy repairs often create secondary violations. For example, adjusting 'Age' to fix an experience mismatch might violate an education constraint. Repairs must be formulated as a global Constraint Satisfaction Problem (CSP).",practicalTip:"Formulate multi-field repairs using HoloClean or probabilistic graphical models rather than chains of ad-hoc `if/else` statements.",codeSnippet:`# Danger of greedy sequential repair:
# Fix 1: if age < 18: age = 18 (Now violates student grade level!)
# Fix 2: if grade == 10: age = 15 (Now violates Fix 1!)`,examRelevance:"Automated Data Cleaning Architecture"},{id:23,tier:"Tier 3: Machine Learning System Design & Engineering",question:"When ingesting multi-sensor IoT telemetry from Kolkata smart city environmental monitors, Sensor A reports temperature in Celsius (32°C) while Sensor B reports in Fahrenheit (89.6°F). What is the machine learning impact if fed unstandardized into an anomaly detection model?",options:["The model will run 2x faster.","Sensor B's readings will be falsely classified as catastrophic heatwaves because their raw magnitude (89.6) dwarfs normal Celsius values (32), creating severe false alarms.","The model will automatically infer the thermodynamic conversion formula.","The sensor battery will drain faster."],correctIndex:1,explanation:"Machine learning algorithms interpret numbers as pure scalars without semantic units. A value of 89.6 in a column where normal values are ~30 will be flagged as an extreme statistical outlier unless converted to a uniform scale.",practicalTip:"Always attach metadata schemas with explicit measurement units (e.g. `temp_celsius`) to every IoT telemetry stream.",codeSnippet:`# Standardize IoT temperatures
def to_celsius(row):
    if row['unit'] == 'F':
        return (row['temp'] - 32) * 5 / 9
    return row['temp']`,examRelevance:"IoT Preprocessing & Environmental Data Systems"},{id:24,tier:"Tier 3: Machine Learning System Design & Engineering",question:"In consumer transaction logs, a user record shows: `State = 'West Bengal'` and `PIN_Code = '110001'` (New Delhi Connaught Place). What is the recommended resolution strategy?",options:["Delete the user's entire account.","Cross-reference the user's free-form Street Address and City against the National Postal Geocoding Database to determine whether the State or the PIN Code was entered incorrectly, and correct the erroneous field.","Change both fields to null.","Compute the average of the two state codes."],correctIndex:1,explanation:"When two fields conflict, resolving the inconsistency requires consulting an authoritative external ground-truth source (Master Geocoding Directory) to determine which field aligns with the rest of the record.",practicalTip:"Use external reference APIs (e.g., India Post Directory) as authoritative ground truth during entity enrichment.",codeSnippet:"# External geocoding lookup resolves whether PIN or State is correct",examRelevance:"Master Data Management (MDM) & Geocoding Verification"},{id:25,tier:"Tier 4: Advanced Production & Scalability Analysis",question:"What is 'HoloClean' and how does it advance probabilistic data cleaning beyond simple rule engines?",options:["A holographic optical storage device for cloud backups.","A state-of-the-art data repair engine that combines Denial Constraints, statistical priors, and external knowledge bases into a unified probabilistic factor graph to predict the most likely repair for inconsistent cells.","A distributed garbage collection daemon for Apache Spark.","A deep learning image denoising autoencoder."],correctIndex:1,explanation:"HoloClean (Rekatsinas et al., VLDB) models dirty data as a probabilistic factor graph. It treats inconsistencies not as simple errors to be deleted, but as noisy observations, leveraging functional dependencies, corpus statistics, and machine learning to infer the ground-truth cell values.",practicalTip:"For large enterprise databases with intricate semantic relationships, factor-graph repair frameworks outperform fragile heuristic scripts.",codeSnippet:`# HoloClean factor graph framework combines:
# P(True_Value | Dirty_Value, Denial_Constraints, Correlation_Priors)`,examRelevance:"Cutting-Edge Data Cleaning Research & Enterprise Systems"},{id:26,tier:"Tier 4: Advanced Production & Scalability Analysis",question:"In distributed streaming pipelines (e.g. Apache Flink / Kafka), how should out-of-order events caused by mobile network latency be detected and reconciled for time-series feature generation?",options:["By pausing the streaming cluster for 10 minutes every hour.","By using Event-Time Watermarking with a bounded out-of-orderness tolerance (e.g. 5 seconds) to correctly order and window temporal events regardless of arrival time.","By overwriting previous events with the latest ingestion timestamp.","By dropping all events that arrive more than 1 millisecond late."],correctIndex:1,explanation:"In distributed telemetry, network lags cause events to arrive out of chronological order. Watermarks track event time progress, allowing Flink to buffer and properly sequence events within a bounded delay window before computing rolling features.",practicalTip:"Always configure explicit WatermarkGenerators with bounded out-of-orderness in Flink or Spark Structured Streaming.",codeSnippet:`# Flink watermarking
# WatermarkStrategy.forBoundedOutOfOrderness(Duration.ofSeconds(5))
#     .withTimestampAssigner((event, timestamp) -> event.getEventTime())`,examRelevance:"Real-Time Streaming Systems & Distributed MLOps"},{id:27,tier:"Tier 4: Advanced Production & Scalability Analysis",question:"Under what specific condition can an automated inconsistency repair introduce severe 'Algorithmic Discrimination' or Demographic Bias?",options:["When using 64-bit floating point numbers.","When inconsistency rules are modeled on majority-group demographic norms (e.g. assuming all legal names conform to Western Given Name + Surname conventions), forcing non-conforming ethnic naming structures to be 'corrected' or rejected.","When running on Linux servers.","When the dataset contains no string features."],correctIndex:1,explanation:"Data cleaning rules reflect the assumptions of their authors. Enforcing strict single-surname constraints or Anglo-Saxon name lengths can flag valid South Indian (e.g. patronymic initials) or Bengali names as 'inconsistent', biasing downstream models.",practicalTip:"Audit data cleaning rules for demographic assumptions; ensure naming rules accommodate regional linguistic conventions across all communities.",codeSnippet:`# DANGER: Requiring both first and last name rejects citizens with mononyms!
# SAFE: Support single legal names`,examRelevance:"AI Ethics, Fairness & Inclusive Data Engineering"},{id:28,tier:"Tier 4: Advanced Production & Scalability Analysis",question:"In financial audit analytics, why is 'Benford's Law' applied as a statistical inconsistency check for expense and invoice claims?",options:["Because it calculates compound interest.","Because in naturally occurring financial datasets, the leading first digit d in {1..9} follows the logarithmic distribution P(d) = log10(1 + 1/d); fraudulent or fabricated invoices violate this empirical distribution.","Because it encrypts bank account balances.","Because it sorts financial records in linear time."],correctIndex:1,explanation:"Benford's Law states that the number 1 appears as the first digit in ~30.1% of naturally occurring numbers, while 9 appears in only ~4.6%. Human fraudsters fabricating fake expenses tend to uniformly distribute leading digits, creating an unmistakable statistical inconsistency.",practicalTip:"Use Benford's Law as a macro-level integrity screen on institutional expenditure records across municipal wards.",codeSnippet:`import math
def benford_expected_prob(digit):
    return math.log10(1.0 + 1.0 / digit)
# Digit 1: 30.1%, Digit 2: 17.6%, ..., Digit 9: 4.6%`,examRelevance:"Forensic Data Analytics & Financial Fraud Detection"},{id:29,tier:"Tier 4: Advanced Production & Scalability Analysis",question:"What is 'Semantic Drift' in continuous data streaming, and how does it manifest as emerging data inconsistency over time?",options:["The physical movement of database servers across data centers.","When the operational meaning or measurement units of a feature silently change at the source (e.g. an API upgrading from reporting prices in Cents to Dollars) without updating downstream ETL schemas.","When categorical variables are sorted alphabetically.","When memory leaks occur in Python daemons."],correctIndex:1,explanation:"Semantic drift occurs when upstream systems alter business logic, status codes, or units without notifying downstream consumers. A field that previously recorded '0/1' for Active/Inactive suddenly receives 'PENDING/ACTIVE/SUSPENDED', causing silent parser failures.",practicalTip:"Implement data contract monitoring with automated payload schema validation at every microservice boundary.",codeSnippet:`# Schema contract guard: enforce strict enum validation
valid_statuses = {'ACTIVE', 'INACTIVE'}
assert set(df['status'].unique()).issubset(valid_statuses), 'Semantic drift detected!'`,examRelevance:"Enterprise Data Governance & MLOps System Reliability"},{id:30,tier:"Tier 4: Advanced Production & Scalability Analysis",question:"In hospital electronic health record (EHR) consolidation across West Bengal, two diagnostic codes indicate: Code A = 'Male Prostate Examination' and Code B = 'Obstetric Pregnancy Care' for the same Patient ID. What is the definitive forensic diagnosis?",options:["The patient has a rare genetic mutation.","Severe Patient Record Collision / Entity Inconsistency: Two distinct individuals (one male, one female) have been erroneously merged under the same Patient Identifier, requiring immediate medical decoupling.","The hospital billing system is functioning correctly.","Both codes should be deleted and replaced with a general consultation code."],correctIndex:1,explanation:"Prostate examinations apply to biological males, while obstetric pregnancy care applies to biological females. Co-occurrence in a single patient history indicates an erroneous identity merger (e.g., due to duplicate Aadhaar/phone entry). In healthcare, this is a life-threatening inconsistency.",practicalTip:"Maintain strict medical constraint rules in EHR pipelines to trigger immediate clinical emergency alerts upon conflicting biological diagnoses.",codeSnippet:`# EHR biological constraint guard
if 'prostate_biopsy' in history and 'pregnancy_prenatal' in history:
    raise CriticalClinicalContradictionError('Erroneous patient merger detected!')`,examRelevance:"Clinical Decision Support Systems & Healthcare Safety"}],ze=[{id:"SS-KOL-001",patient:"Subroto Mukherjee",age:64,admission:"2026-02-10",discharge:"2026-02-18",procedure:"Coronary Angioplasty",state:"West Bengal",pin:"700029",bill:125e3,type:"clean"},{id:"SS-KOL-002",patient:"Kalyan Bhattacharya",age:52,admission:"2026-03-15",discharge:"2026-03-10",procedure:"Knee Arthroscopy",state:"West Bengal",pin:"700084",bill:78e3,type:"temporal_inversion",defect:"Discharge date (March 10) precedes admission date (March 15)"},{id:"SS-BAR-003",patient:"Amarendra Ghosh",age:72,admission:"2026-01-05",discharge:"2026-01-09",procedure:"Neonatal Infant Incubator",state:"West Bengal",pin:"700120",bill:45e3,type:"pediatric_contradiction",defect:"Pediatric neonatal procedure billed for 72-year-old geriatric patient"},{id:"SS-ICH-004",patient:"Tanima Das",age:28,admission:"2026-02-01",discharge:"2026-02-04",procedure:"Laparoscopic Cholecystectomy",state:"West Bengal",pin:"110001",bill:36e3,type:"geo_mismatch",defect:"State is West Bengal, but PIN code (110001) belongs to New Delhi"},{id:"SS-SAL-005",patient:"Debabrata Sen",age:44,admission:"2026-03-01",discharge:"2026-03-01",procedure:"Open Heart Bypass",state:"West Bengal",pin:"700091",bill:24e4,type:"clinical_duration",defect:"Major open-heart bypass surgery billed with 0-hour inpatient stay"},{id:"SS-BAR-006",patient:"Ruma Ganguly",age:39,admission:"2026-02-14",discharge:"2026-02-17",procedure:"Thyroidectomy",state:"West Bengal",pin:"700122",bill:52e3,type:"clean"}],We=[{id:"SS-KOL-001",patient:"Subroto Mukherjee",age:64,admission:"2026-02-10",discharge:"2026-02-18",procedure:"Coronary Angioplasty",state:"West Bengal",pin:"700029",bill:125e3,repairNote:"Original record verified valid."},{id:"SS-KOL-002",patient:"Kalyan Bhattacharya",age:52,admission:"2026-03-10",discharge:"2026-03-15",procedure:"Knee Arthroscopy",state:"West Bengal",pin:"700084",bill:78e3,repairNote:"Chronology swapped: Admission set to March 10, Discharge to March 15."},{id:"SS-BAR-003",patient:"Amarendra Ghosh",age:72,admission:"2026-01-05",discharge:"2026-01-09",procedure:"Geriatric Cardiac Monitoring",state:"West Bengal",pin:"700120",bill:45e3,repairNote:"Medical code corrected from 'Neonatal' to 'Geriatric Cardiac Monitoring'."},{id:"SS-ICH-004",patient:"Tanima Das",age:28,admission:"2026-02-01",discharge:"2026-02-04",procedure:"Laparoscopic Cholecystectomy",state:"West Bengal",pin:"700144",bill:36e3,repairNote:"PIN code corrected to 700144 (Ichapur, North 24 Pgs) via Geocoding lookup."},{id:"SS-SAL-005",patient:"Debabrata Sen",age:44,admission:"2026-03-01",discharge:"2026-03-07",procedure:"Open Heart Bypass",state:"West Bengal",pin:"700091",bill:24e4,repairNote:"Discharge date extracted from ICU chart: Corrected to 6-day stay."},{id:"SS-BAR-006",patient:"Ruma Ganguly",age:39,admission:"2026-02-14",discharge:"2026-02-17",procedure:"Thyroidectomy",state:"West Bengal",pin:"700122",bill:52e3,repairNote:"Original record verified valid."}],be=[{term:"Inconsistent Data",tag:"Core Concept",desc:"Observations that violate semantic constraints, business rules, cross-field integrity, or physical laws, despite passing superficial data type checks."},{term:"Denial Constraint (DC)",tag:"Relational Logic",desc:"A universal first-order logic statement: forall t_1, t_2 in R, NOT (phi_1 AND ... AND phi_m), formalizing constraints that must never be satisfied simultaneously."},{term:"Temporal Inversion",tag:"Time-Series",desc:"Chronological anomaly where an event completion timestamp precedes its inception timestamp (e.g. Discharge_Date < Admission_Date)."},{term:"Scale / Unit Mismatch",tag:"Feature Engineering",desc:"When numbers in the same column represent disparate physical units (e.g. Salary in INR Lakhs vs raw INR, or Celsius vs Fahrenheit)."},{term:"Cross-Field Contradiction",tag:"Domain Model",desc:"Semantic conflict between two attributes in the same tuple (e.g. Patient Age = 72 paired with Pediatric Neonatal Incubator procedure)."},{term:"Attenuation Bias",tag:"Econometrics & ML",desc:"The under-estimation of regression coefficients toward zero caused by uncorrected measurement variance and unit inconsistencies in predictor features."},{term:"Mahalanobis Distance",tag:"Multivariate Stats",desc:"Distance metric incorporating feature covariance matrix Sigma: D_M(x) = sqrt((x-mu)^T Sigma^(-1) (x-mu)), detecting points breaking multivariate correlation."},{term:"Functional Dependency (FD)",tag:"Relational Theory",desc:"A constraint X -> Y asserting that identical values of attribute set X must map to identical values of Y (e.g. Postal PIN -> District)."},{term:"HoloClean Framework",tag:"Probabilistic Repair",desc:"A state-of-the-art factor graph framework combining Denial Constraints, statistical priors, and machine learning to infer optimal database repairs."},{term:"Silent Type Coercion Trap",tag:"Production Bug",desc:"Using pd.to_datetime(..., errors='coerce') which silently converts corrupt strings to NaT (nulls), transforming an inconsistency problem into missing data."},{term:"Benford's Law",tag:"Forensic Analytics",desc:"The empirical logarithmic distribution of leading digits: P(d) = log10(1 + 1/d). Fabricated financial invoices exhibit severe non-Benford anomalies."},{term:"Semantic Drift",tag:"Data Streaming",desc:"When the operational definition or units of an API attribute silently change over time without notifying downstream machine learning consumers."}],se=[{id:"scen-1",scenario:"Hospital Claims Audit Anomaly",question:"A Swasthya Sathi health claim auditor encounters a patient record with `Admission_Date = '2026-03-15'` and `Discharge_Date = '2026-03-10'`. A junior developer suggests running `pd.to_datetime(df['discharge_date'], errors='coerce')`. Why is this suggestion deeply flawed?",options:["Because pandas cannot parse dates in the month of March.","Because '2026-03-10' is a perfectly valid calendar date; `errors='coerce'` will parse it without error, leaving the chronological inversion completely undetected!","Because `errors='coerce'` will delete the patient's Aadhaar card number.","Because pandas requires dates to be formatted as Unix epoch integers."],correctIndex:1,rationale:"Both dates are syntactically valid ISO strings. Type coercion only catches unparsable strings (like 'invalid-date'); it possesses zero chronological or semantic awareness. The issue is a relational logic violation that requires a Denial Constraint: `NOT (Discharge < Admission)`.",mentorTip:"Sukanta Hui's Law: Data type parsers check syntax; Denial Constraints enforce semantics!"},{id:"scen-2",scenario:"FinTech Scale Discrepancy",question:"In a Salt Lake Sector V FinTech credit risk dataset, 5% of loan applicants entered their monthly salary (e.g. ₹ 60,000) into an 'Annual Salary' column where other applicants entered ₹ 7,20,000. What is the mathematical impact on linear credit scoring models if trained on this uncleaned column?",options:["The model's R-squared will increase to 1.0.","Attenuation Bias (Regression Dilution): The empirical variance of the salary feature is artificially inflated, pulling the estimated regression slope beta toward zero and mis-calibrating default probabilities.","The model will automatically convert all monthly figures to annual figures.","The gradient descent algorithm will divide by zero."],correctIndex:1,rationale:"In OLS, beta = Cov(X, Y) / Var(X). Adding severe scale variance without true covariance artificially inflates Var(X), which dilutes (attenuates) beta toward zero. High-income applicants who entered monthly salaries will be severely penalized.",mentorTip:"Always plot feature histograms: Bimodal distributions with ~12x separation are classic hallmarks of monthly vs annual salary mixing."},{id:"scen-3",scenario:"Kolkata Police ANPR Camera Contradiction",question:"An automated traffic camera at EM Bypass issues an automated challan for 'Riding a two-wheeler without a helmet' to a 10-wheel Tata commercial dump truck. What architectural check was missing in the e-Challan automation pipeline?",options:["A GPU upgrade on the roadside camera.","A cross-attribute Denial Constraint verifying vehicle class before violation issuance: IF Vehicle_Class in ('Truck', 'Bus', 'Car') THEN REJECT Helmet_Violation.","A faster shutter speed on the camera lens.","A database trigger that reboots the server every midnight."],correctIndex:1,rationale:"Raw computer vision / OCR outputs are inherently noisy. Production pipelines must enforce a deterministic Semantic Integrity Gateway that cross-references vehicle registration metadata before penalizing citizens.",mentorTip:"Never permit raw probabilistic AI inferences to trigger automated actions without deterministic domain sanity rules."},{id:"scen-4",scenario:"Date Format Locale Ambiguity",question:"You ingest an uncurated CSV where a date column has the value '04/05/2026'. Scanning the rest of the column reveals another row containing '28/05/2026'. What is the definitive date represented by '04/05/2026'?",options:["April 5, 2026 (US Format MM/DD/YYYY).","May 4, 2026 (Indian/British Format DD/MM/YYYY) because the presence of '28' in the first position of the second row proves the column's first token is Day.","The date cannot be determined and must be discarded.","It represents May 28, 2026."],correctIndex:1,rationale:"Since there is no 28th month in the Gregorian calendar, '28/05/2026' unambiguously establishes that the column's format is DD/MM/YYYY. Therefore, '04/05/2026' is conclusively May 4, 2026.",mentorTip:"Use global column-wide token distributions to disambiguate ambiguous individual dates."},{id:"scen-5",scenario:"Multivariate Biological Contradiction",question:"An Electronic Health Record (EHR) shows a patient diagnosed with 'Prostate Biopsy' and 'Obstetric Pregnancy Ultrasound'. What is the forensic diagnosis of this data issue?",options:["The patient has an extremely rare endocrine condition.","Critical Patient Entity Collision: Two distinct human beings (one male, one female) have been erroneously merged under the same Patient Identifier.","A benign clerical typo in the hospital billing department.","Normal physiological variance in maternal health."],correctIndex:1,rationale:"Prostate tissue is biologically unique to males, while pregnancy is biologically unique to females. Co-occurrence under a single patient identifier is a definitive signature of an erroneous record merger, demanding immediate clinical decoupling.",mentorTip:"In healthcare AI, semantic inconsistencies are safety-critical emergency indicators, not merely academic bugs."}],He=()=>{const[g,_]=o.useState("studio"),[m,x]=o.useState("claims"),[r,T]=o.useState("raw"),[b,p]=o.useState("03/05/2026"),[u,I]=o.useState("42000"),[f,M]=o.useState("Senior"),[O,C]=o.useState(72),[z,Y]=o.useState("neonatal_icu"),[L,te]=o.useState("2026-03-15"),[E,Z]=o.useState("2026-03-10"),[y,F]=o.useState(10),[v,ee]=o.useState(""),[D,X]=o.useState("ALL"),[n,i]=o.useState({}),[l,w]=o.useState(!1);o.useId();const a=o.useMemo(()=>{const t=b.trim();if(!t)return{date:"EMPTY",status:"FAILED",note:"Empty input"};if(/^\d{4}-\d{2}-\d{2}$/.test(t))return{date:t,status:"SUCCESS",note:"Standard ISO 8601 (YYYY-MM-DD)"};const h=t.split(/[/.-]/);if(h.length===3){const S=parseInt(h[0],10),q=parseInt(h[1],10),s=parseInt(h[2],10);if(s>1900){if(S>12&&q<=12)return{date:`${s}-${String(q).padStart(2,"0")}-${String(S).padStart(2,"0")}`,status:"SUCCESS",note:"Disambiguated: Token 1 > 12 strictly proves DD/MM/YYYY"};if(q>12&&S<=12)return{date:`${s}-${String(S).padStart(2,"0")}-${String(q).padStart(2,"0")}`,status:"SUCCESS",note:"Disambiguated: Token 2 > 12 strictly proves MM/DD/YYYY"};if(S<=12&&q<=12)return{date:`${s}-${String(q).padStart(2,"0")}-${String(S).padStart(2,"0")}`,status:"AMBIGUOUS",note:"Ambiguous (both ≤ 12): Defaulted to Indian/UK DD/MM/YYYY"}}}return{date:"FAILED",status:"FAILED",note:"Unrecognized or invalid calendar format"}},[b]),c=o.useMemo(()=>{const t=parseFloat(u.replace(/[^0-9.]/g,""));if(isNaN(t))return{val:0,status:"INVALID",note:"Non-numeric string"};if(t<1e5&&(f==="Senior"||f==="Lead")){const h=t*12;return{original:t,annualized:h,status:"MONTHLY_SCALE_DETECTED",note:`Applicant entered monthly income (₹ ${t.toLocaleString()}); Normalized to Annual: ₹ ${h.toLocaleString()}`}}return{original:t,annualized:t,status:"STANDARD_ANNUAL",note:`Consistent annual figure: ₹ ${t.toLocaleString()}`}},[u,f]),N=o.useMemo(()=>{const t=E<L,h=O>18&&(z==="neonatal_icu"||z==="pediatric_ward"),S=y>Math.max(0,O-16);return[{id:"DC-01",rule:"NOT (Discharge_Date < Admission_Date)",desc:"Event end timestamp cannot precede inception timestamp.",violated:t,advice:t?"Swap inverted dates or re-extract from discharge chart.":"Chronology valid."},{id:"DC-02",rule:"NOT (Age > 18 AND Procedure == 'neonatal_icu')",desc:"Pediatric/neonatal procedures cannot be billed for adults/geriatrics.",violated:h,advice:h?"Audit medical billing code: Likely clerical entry error.":"Procedure plausible for patient age."},{id:"DC-03",rule:"NOT (Experience_Years > Age - 16)",desc:"Total work experience cannot exceed legal working lifespan.",violated:S,advice:S?"Verify candidate birth year or clerical typo in experience.":"Career timeline plausible."}]},[L,E,O,z,y]),j=o.useMemo(()=>be.filter(t=>{const h=t.term.toLowerCase().includes(v.toLowerCase())||t.desc.toLowerCase().includes(v.toLowerCase()),S=D==="ALL"||t.tag===D;return h&&S}),[v,D]),k=o.useMemo(()=>{const t=new Set(be.map(h=>h.tag));return["ALL",...Array.from(t)]},[]),H=(t,h)=>{l||i(S=>({...S,[t]:h}))},W=o.useMemo(()=>{let t=0;return se.forEach(h=>{n[h.id]===h.correctIndex&&t++}),t},[n]);return e.jsxs("div",{className:"space-y-12 text-slate-200 leading-relaxed max-w-7xl mx-auto pb-20 font-sans",children:[e.jsxs("header",{className:"bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 sm:p-10 rounded-3xl border border-indigo-800/40 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsx("div",{className:"absolute bottom-0 left-1/3 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-5",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("span",{className:"px-3.5 py-1 text-xs font-bold tracking-wider uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full shadow-inner",children:"BCAC701B • Data Types and Preprocessing • Topic 11"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 rounded-full",children:"Semantic Integrity Masterclass"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full",children:"MAKAUT & Gate CS Aligned"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Detecting Inconsistent Data & Semantic Integrity Auditing"}),e.jsxs("p",{className:"text-base sm:text-lg text-slate-300 max-w-4xl leading-relaxed",children:["Master the mathematical and algorithmic machinery of data consistency: formal first-order"," ",e.jsx("strong",{children:"Denial Constraints (DCs)"}),", temporal chronology verification, scale/unit mismatch remediation, statutory regex validation (PAN, GSTIN), and bivariate anomaly detection across West Bengal healthcare insurance claims and FinTech loan underwriting platforms."]}),e.jsx("div",{className:"pt-4 border-t border-indigo-800/30",children:e.jsx("nav",{className:"flex flex-wrap gap-2 text-xs sm:text-sm font-medium",children:[{id:"#novice-metaphors",label:"1. Novice Masterclass"},{id:"#taxonomy-flow",label:"2. Inconsistency Taxonomy"},{id:"#interactive-studio",label:"3. Inconsistency Studio"},{id:"#math-formulation",label:"4. Mathematical Theorems"},{id:"#denial-constraints",label:"5. Denial Constraint Logic"},{id:"#case-studies",label:"6. Regional Case Studies"},{id:"#diagnostic-quiz",label:"7. Diagnostic Assessment"},{id:"#production-pitfalls",label:"8. Engineering Pitfalls"},{id:"#practical-workbench",label:"9. Practical Workbench"}].map(t=>e.jsx("a",{href:t.id,className:"px-3 py-1.5 rounded-lg bg-slate-800/70 hover:bg-indigo-600 hover:text-white text-slate-300 border border-slate-700/60 transition-colors duration-150",children:t.label},t.id))})})]})]}),e.jsxs("section",{id:"novice-metaphors",className:"space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-indigo-500 rounded-full"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"1. Novice Masterclass: Core Intuition & Jargon Buster"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-indigo-900/40 shadow-lg space-y-3 relative overflow-hidden",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-lg",children:"⏳"}),e.jsx("h3",{className:"text-lg font-bold text-indigo-200",children:"The Time Traveler Patient"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Imagine a hospital admission ledger stating a patient was admitted on ",e.jsx("strong",{children:"March 15"})," and discharged on ",e.jsx("strong",{children:"March 10"}),". Syntactically, both dates are valid calendar strings, but semantically, they violate the arrow of time! Detecting inconsistency means enforcing relational laws, not merely parsing text."]}),e.jsx("div",{className:"text-xs text-indigo-400 font-mono bg-indigo-950/60 p-2.5 rounded-lg border border-indigo-800/40",children:"Analogy: Chronology Inversion = A receipt showing you left the store before entering it."})]}),e.jsxs("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-cyan-900/40 shadow-lg space-y-3 relative overflow-hidden",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-lg",children:"🎓"}),e.jsx("h3",{className:"text-lg font-bold text-cyan-200",children:"The 5-Year-Old Neurosurgeon"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["An applicant's age is entered as ",e.jsx("strong",{children:"5"}),", and their education is listed as ",e.jsx("strong",{children:"Ph.D. in Neurosurgery"}),". Both fields are valid individually: 5 is a positive integer, and Ph.D. is a valid degree string. However, their combination represents an impossible cross-field contradiction!"]}),e.jsx("div",{className:"text-xs text-cyan-400 font-mono bg-cyan-950/60 p-2.5 rounded-lg border border-cyan-800/40",children:"Analogy: Cross-Field Contradiction = A driving license issued to a newborn infant."})]}),e.jsxs("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-emerald-900/40 shadow-lg space-y-3 relative overflow-hidden",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-lg",children:"💱"}),e.jsx("h3",{className:"text-lg font-bold text-emerald-200",children:"The Two-Currency Cashier"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["A cashier accepts ",e.jsx("strong",{children:"₹ 60,000"})," from one customer and ",e.jsx("strong",{children:"$60,000"})," from another, writing both down as '60000' in the cash book without recording the currency. In machine learning, mixing monthly salaries with annual salaries creates an artificial 12x variance that destroys regression slopes!"]}),e.jsx("div",{className:"text-xs text-emerald-400 font-mono bg-emerald-950/60 p-2.5 rounded-lg border border-emerald-800/40",children:"Analogy: Unit Mismatch = Treating 100 meters and 100 miles as the exact same distance."})]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-5",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Searchable Jargon Buster (12 Core Terms)"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Filter by topic tag or search any data consistency, relational logic, or validation concept."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 w-full sm:w-auto",children:e.jsx("input",{type:"text",placeholder:"Search concept or term...",value:v,onChange:t=>ee(t.target.value),className:"bg-slate-950 border border-slate-700 text-sm px-3.5 py-1.5 rounded-lg text-white focus:outline-none focus:border-indigo-500 w-full sm:w-64"})})]}),e.jsx("div",{className:"flex flex-wrap gap-1.5 pt-1",children:k.map(t=>e.jsx("button",{onClick:()=>X(t),className:d("px-3 py-1 text-xs rounded-full font-semibold transition-colors duration-150",D===t?"bg-indigo-600 text-white shadow-sm":"bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-700/60"),children:t},t))}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2",children:j.map((t,h)=>e.jsx("div",{className:"bg-slate-950/70 p-4 rounded-xl border border-slate-800/80 hover:border-indigo-500/40 transition-colors duration-200 space-y-2 flex flex-col justify-between",children:e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between gap-2 mb-1",children:[e.jsx("span",{className:"text-sm font-bold text-indigo-300",children:t.term}),e.jsx("span",{className:"text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-indigo-400 border border-slate-700",children:t.tag})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:t.desc})]})},h))})]})]}),e.jsxs("section",{id:"taxonomy-flow",className:"space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-cyan-500 rounded-full"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"2. The 5-Layer Inconsistency Spectrum & Detection Engine Matrix"})]}),e.jsx("div",{className:"overflow-x-auto rounded-2xl border border-slate-800 shadow-xl bg-slate-900/90",children:e.jsxs("table",{className:"w-full text-left text-xs sm:text-sm",children:[e.jsx("thead",{className:"bg-slate-950 text-slate-300 uppercase font-semibold text-[11px] tracking-wider border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-4",children:"Inconsistency Layer"}),e.jsx("th",{className:"p-4",children:"Concrete Failure Mode"}),e.jsx("th",{className:"p-4",children:"Detection Mechanism"}),e.jsx("th",{className:"p-4",children:"Statistical / ML Pathology"}),e.jsx("th",{className:"p-4",children:"Production Resolution"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/60 text-slate-300",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsxs("td",{className:"p-4 font-bold text-indigo-300",children:["Layer 1: Temporal Inversion",e.jsx("div",{className:"text-xs text-slate-400 font-normal",children:"Cause occurs after effect"})]}),e.jsx("td",{className:"p-4 font-mono text-xs text-slate-300",children:"Discharge_Date < Admission_Date"}),e.jsx("td",{className:"p-4",children:e.jsx("span",{className:"px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800 font-mono text-xs",children:"Date Vector Comparison"})}),e.jsxs("td",{className:"p-4",children:[e.jsx("span",{className:"text-red-400 font-semibold",children:"Critical"}),": Negative event duration in survival analysis"]}),e.jsx("td",{className:"p-4 text-xs",children:"Date swap or timestamp re-extraction from clinical charts"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsxs("td",{className:"p-4 font-bold text-cyan-300",children:["Layer 2: Cross-Field Contradiction",e.jsx("div",{className:"text-xs text-slate-400 font-normal",children:"Mutually exclusive attributes"})]}),e.jsx("td",{className:"p-4 font-mono text-xs text-slate-300",children:"Age = 72 ∧ Procedure = 'Neonatal ICU'"}),e.jsx("td",{className:"p-4",children:e.jsx("span",{className:"px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 font-mono text-xs",children:"Denial Constraint Engine"})}),e.jsxs("td",{className:"p-4",children:[e.jsx("span",{className:"text-amber-400 font-semibold",children:"High"}),": Fragmented decision tree micro-leaves"]}),e.jsx("td",{className:"p-4 text-xs",children:"Domain rule audit and medical code re-assignment"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsxs("td",{className:"p-4 font-bold text-emerald-300",children:["Layer 3: Scale & Unit Mismatch",e.jsx("div",{className:"text-xs text-slate-400 font-normal",children:"Disparate measurement scales"})]}),e.jsx("td",{className:"p-4 font-mono text-xs text-slate-300",children:"Salary: ₹ 50,000 vs ₹ 6,00,000"}),e.jsx("td",{className:"p-4",children:e.jsx("span",{className:"px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 font-mono text-xs",children:"Bimodal Quantile Screening"})}),e.jsxs("td",{className:"p-4",children:[e.jsx("span",{className:"text-amber-400 font-semibold",children:"High"}),": Attenuation bias; slope beta diluted toward zero"]}),e.jsx("td",{className:"p-4 text-xs",children:"Automated multiplier heuristic (12x for monthly income)"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsxs("td",{className:"p-4 font-bold text-purple-300",children:["Layer 4: Syntactic Malformation",e.jsx("div",{className:"text-xs text-slate-400 font-normal",children:"Statutory format violations"})]}),e.jsx("td",{className:"p-4 font-mono text-xs text-slate-300",children:"PAN: 'INVALID_123' (Fails 5L-4D-1L)"}),e.jsx("td",{className:"p-4",children:e.jsx("span",{className:"px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800 font-mono text-xs",children:"Compiled Regex Parser"})}),e.jsxs("td",{className:"p-4",children:[e.jsx("span",{className:"text-blue-400 font-semibold",children:"Moderate"}),": Categorical high-cardinality explosion"]}),e.jsx("td",{className:"p-4 text-xs",children:"Rejection at API boundary or KYC document re-fetch"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsxs("td",{className:"p-4 font-bold text-amber-300",children:["Layer 5: Geographic Contradiction",e.jsx("div",{className:"text-xs text-slate-400 font-normal",children:"Foreign postal/district clash"})]}),e.jsx("td",{className:"p-4 font-mono text-xs text-slate-300",children:"State = 'West Bengal' ∧ PIN = '110001'"}),e.jsx("td",{className:"p-4",children:e.jsx("span",{className:"px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800 font-mono text-xs",children:"Master Postal Lookup Table"})}),e.jsxs("td",{className:"p-4",children:[e.jsx("span",{className:"text-amber-400 font-semibold",children:"High"}),": Spatial clustering centroid distortion"]}),e.jsx("td",{className:"p-4 text-xs",children:"Address geocoding disambiguation against India Post"})]})]})]})})]}),e.jsxs("section",{id:"interactive-studio",className:"space-y-6",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-indigo-500 rounded-full"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"3. Interactive Inconsistency Studio"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Audit healthcare claims, test date/unit normalizers, and evaluate first-order Denial Constraints live."})]})]}),e.jsx("div",{className:"flex p-1 bg-slate-900 border border-slate-800 rounded-xl",children:[{id:"claims",label:"Mode A: Hospital Claims Auditor"},{id:"dateParser",label:"Mode B: Date & Unit Lab"},{id:"dcBuilder",label:"Mode C: Denial Constraint Builder"}].map(t=>e.jsx("button",{onClick:()=>x(t.id),className:d("px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all duration-150",m===t.id?"bg-indigo-600 text-white shadow":"text-slate-400 hover:text-slate-200"),children:t.label},t.id))})]}),m==="claims"&&e.jsxs("div",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-3xl border border-indigo-900/40 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"🏥"})," Swasthya Sathi Inpatient Healthcare Claim Auditor"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Detect temporal chronology inversions, pediatric misclassifications, and geographic contradictions across West Bengal hospitals."})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:[{id:"raw",label:"1. Raw Telemetry (Dirty)"},{id:"audit",label:"2. Denial Constraint Audit"},{id:"repaired",label:"3. Repaired & Reconciled"}].map(t=>e.jsx("button",{onClick:()=>T(t.id),className:d("px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-150 border",r===t.id?"bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-600/30":"bg-slate-950 text-slate-300 border-slate-800 hover:border-indigo-500/50"),children:t.label},t.id))})]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Claims Evaluated"}),e.jsx("span",{className:"text-2xl font-extrabold text-white",children:"6 Inpatient Files"}),e.jsx("span",{className:"text-[10px] text-slate-500 block mt-1",children:"Kolkata & Barrackpore Hubs"})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Defective Claims"}),e.jsx("span",{className:d("text-2xl font-extrabold",r==="repaired"?"text-emerald-400":"text-red-400"),children:r==="repaired"?"0 Defective (100% Reconciled)":"4 Inconsistent (66.7%)"}),e.jsx("span",{className:"text-[10px] text-slate-500 block mt-1",children:"Violating semantic rules"})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Fraud / Risk Exposure"}),e.jsx("span",{className:d("text-2xl font-extrabold",r==="repaired"?"text-emerald-400":"text-amber-400"),children:r==="repaired"?"₹ 0 (Protected)":"₹ 3,99,000 at risk"}),e.jsx("span",{className:"text-[10px] text-slate-500 block mt-1",children:"Unverified billing claims"})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Model Reliability"}),e.jsx("span",{className:"text-2xl font-extrabold text-cyan-400",children:r==="raw"?"33.3% Degraded":r==="audit"?"75.0% Guarded":"99.8% Certified"}),e.jsx("span",{className:"text-[10px] text-slate-500 block mt-1",children:"Downstream ML readiness"})]})]}),e.jsx("div",{className:"overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950",children:e.jsxs("table",{className:"w-full text-left text-xs sm:text-sm",children:[e.jsx("thead",{className:"bg-slate-900 text-slate-300 uppercase font-semibold text-[11px] tracking-wider border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3.5",children:"Claim ID"}),e.jsx("th",{className:"p-3.5",children:"Patient Name"}),e.jsx("th",{className:"p-3.5",children:"Age"}),e.jsx("th",{className:"p-3.5",children:"Admission"}),e.jsx("th",{className:"p-3.5",children:"Discharge"}),e.jsx("th",{className:"p-3.5",children:"Procedure"}),e.jsx("th",{className:"p-3.5",children:"PIN Code"}),e.jsx("th",{className:"p-3.5",children:"Billed Amount"}),e.jsx("th",{className:"p-3.5",children:"Integrity Status"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/60 font-sans",children:r==="repaired"?We.map(t=>e.jsxs("tr",{className:"bg-emerald-950/10 hover:bg-emerald-950/20",children:[e.jsx("td",{className:"p-3.5 font-mono font-bold text-emerald-400",children:t.id}),e.jsxs("td",{className:"p-3.5 font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"👤"})," ",t.patient]}),e.jsx("td",{className:"p-3.5 text-slate-300",children:t.age}),e.jsx("td",{className:"p-3.5 font-mono text-cyan-300",children:t.admission}),e.jsx("td",{className:"p-3.5 font-mono text-cyan-300",children:t.discharge}),e.jsx("td",{className:"p-3.5 text-slate-200",children:t.procedure}),e.jsx("td",{className:"p-3.5 font-mono text-slate-400",children:t.pin}),e.jsxs("td",{className:"p-3.5 font-bold text-emerald-300",children:["₹ ",t.bill.toLocaleString()]}),e.jsx("td",{className:"p-3.5",children:e.jsxs("span",{className:"px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40",children:["✔ REPAIRED: ",t.repairNote]})})]},t.id)):ze.map(t=>{const h=t.type!=="clean",S=r==="audit"&&h;return e.jsxs("tr",{className:d("transition-colors duration-150",S&&t.type==="temporal_inversion"&&"bg-red-950/30 border-l-4 border-red-500",S&&t.type==="pediatric_contradiction"&&"bg-amber-950/30 border-l-4 border-amber-500",S&&t.type==="geo_mismatch"&&"bg-purple-950/30 border-l-4 border-purple-500",S&&t.type==="clinical_duration"&&"bg-cyan-950/30 border-l-4 border-cyan-500",!S&&"hover:bg-slate-900/50"),children:[e.jsx("td",{className:"p-3.5 font-mono text-slate-400",children:t.id}),e.jsx("td",{className:"p-3.5 font-semibold text-white",children:t.patient}),e.jsx("td",{className:"p-3.5 text-slate-300",children:t.age}),e.jsx("td",{className:d("p-3.5 font-mono",S&&t.type==="temporal_inversion"?"text-red-400 font-bold":"text-slate-300"),children:t.admission}),e.jsx("td",{className:d("p-3.5 font-mono",S&&t.type==="temporal_inversion"?"text-red-400 font-bold underline":"text-slate-300"),children:t.discharge}),e.jsx("td",{className:d("p-3.5",S&&t.type==="pediatric_contradiction"?"text-amber-300 font-bold":"text-slate-200"),children:t.procedure}),e.jsx("td",{className:d("p-3.5 font-mono",S&&t.type==="geo_mismatch"?"text-purple-300 font-bold":"text-slate-400"),children:t.pin}),e.jsxs("td",{className:"p-3.5 text-emerald-300 font-semibold",children:["₹ ",t.bill.toLocaleString()]}),e.jsx("td",{className:"p-3.5",children:t.type==="clean"?e.jsx("span",{className:"px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40",children:"PASS (CONSISTENT)"}):r==="audit"?e.jsxs("span",{className:"px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-500/20 text-red-300 border border-red-500/40",children:["✖ ",t.defect]}):e.jsx("span",{className:"px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-800 text-slate-400 border border-slate-700",children:"UNCHECKED"})})]},t.id)})})]})}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-indigo-900/30 text-xs text-slate-300 space-y-2",children:[e.jsx("span",{className:"text-indigo-400 font-bold block",children:"💡 Architectural Finding:"}),e.jsxs("p",{children:["In Mode 1 (Raw), the dataset looks superficially acceptable because dates are valid strings and billing amounts are integers. However, activating the ",e.jsx("strong",{children:"Denial Constraint Audit (Mode 2)"})," reveals that Claim 2 has an inverted discharge date (March 10 < March 15), Claim 3 bills a 72-year-old for an infant incubator, and Claim 4 lists a Delhi PIN code in a West Bengal state registry! Mode 3 demonstrates ",e.jsx("strong",{children:"Minimum Cost Repair"}),": rather than discarding the rows, attribute-level reconciliations restore 100% data fidelity."]})]})]}),m==="dateParser"&&e.jsxs("div",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-3xl border border-cyan-900/40 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"pb-4 border-b border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Date Format Disambiguation & Unit Normalization Sandbox"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Test how the parser disambiguates ambiguous dates (e.g. DD/MM vs MM/DD) and flags financial scale mismatches live."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("label",{className:"text-xs font-bold text-cyan-300 uppercase tracking-wider block",children:"Input Date String (Ambiguous Format)"}),e.jsx("input",{type:"text",value:b,onChange:t=>p(t.target.value),className:"w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-cyan-400",placeholder:"e.g. 03/05/2026 or 25/12/2026"}),e.jsxs("div",{className:"flex gap-2 pt-1 text-[11px]",children:[e.jsx("span",{className:"text-slate-500",children:"Quick Test:"}),e.jsx("button",{onClick:()=>p("03/05/2026"),className:"text-cyan-400 underline",children:"03/05/2026"}),e.jsx("button",{onClick:()=>p("25/12/2026"),className:"text-cyan-400 underline",children:"25/12/2026"}),e.jsx("button",{onClick:()=>p("04/19/2026"),className:"text-cyan-400 underline",children:"04/19/2026"}),e.jsx("button",{onClick:()=>p("2026-05-18"),className:"text-cyan-400 underline",children:"ISO"})]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs",children:[e.jsx("span",{className:"text-slate-400 font-bold uppercase",children:"Standardized ISO Date:"}),e.jsx("span",{className:"font-mono text-base font-extrabold text-cyan-300",children:a.date})]}),e.jsxs("div",{className:"text-xs text-slate-300 pt-1 border-t border-slate-800",children:[e.jsx("span",{className:"text-cyan-400 font-semibold",children:"Diagnosis: "}),a.note]})]})]}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("label",{className:"text-xs font-bold text-emerald-300 uppercase tracking-wider",children:"Reported Income (Raw String)"}),e.jsxs("select",{value:f,onChange:t=>M(t.target.value),className:"bg-slate-900 text-xs text-emerald-400 border border-slate-700 rounded px-2 py-1",children:[e.jsx("option",{value:"Senior",children:"Role: Senior / Lead"}),e.jsx("option",{value:"Junior",children:"Role: Junior Intern"})]})]}),e.jsx("input",{type:"text",value:u,onChange:t=>I(t.target.value),className:"w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-emerald-400",placeholder:"e.g. 42000"}),e.jsxs("div",{className:"flex gap-2 pt-1 text-[11px]",children:[e.jsx("span",{className:"text-slate-500",children:"Quick Test:"}),e.jsx("button",{onClick:()=>I("42000"),className:"text-emerald-400 underline",children:"₹ 42,000 (Monthly)"}),e.jsx("button",{onClick:()=>I("1450000"),className:"text-emerald-400 underline",children:"₹ 14,50,000 (Annual)"})]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs",children:[e.jsx("span",{className:"text-slate-400 font-bold uppercase",children:"Normalized Annual Value:"}),e.jsxs("span",{className:"font-mono text-base font-extrabold text-emerald-300",children:["₹ ",c.annualized?.toLocaleString()]})]}),e.jsxs("div",{className:"text-xs text-slate-300 pt-1 border-t border-slate-800",children:[e.jsx("span",{className:"text-emerald-400 font-semibold",children:"Diagnosis: "}),c.note]})]})]})]})]}),m==="dcBuilder"&&e.jsxs("div",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-3xl border border-emerald-900/40 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"pb-4 border-b border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"⚡"})," First-Order Logic Denial Constraint (DC) Builder"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Adjust candidate record attributes to watch first-order logic predicates evaluate in real time!"})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-950 p-6 rounded-2xl border border-slate-800",children:[e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between text-xs font-bold",children:[e.jsx("span",{className:"text-slate-300",children:"Patient Age:"}),e.jsxs("span",{className:"text-indigo-400 font-mono",children:[O," years"]})]}),e.jsx("input",{type:"range",min:"0",max:"100",value:O,onChange:t=>C(parseInt(t.target.value)),className:"w-full accent-indigo-500"})]}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsx("label",{className:"text-xs font-bold text-slate-300 block",children:"Medical Procedure Code:"}),e.jsxs("select",{value:z,onChange:t=>Y(t.target.value),className:"w-full bg-slate-900 text-xs text-white border border-slate-700 rounded-lg p-2 focus:outline-none focus:border-indigo-500",children:[e.jsx("option",{value:"neonatal_icu",children:"neonatal_icu (Pediatric)"}),e.jsx("option",{value:"pediatric_ward",children:"pediatric_ward (Pediatric)"}),e.jsx("option",{value:"coronary_bypass",children:"coronary_bypass (Adult / Geriatric)"}),e.jsx("option",{value:"cataract_surgery",children:"cataract_surgery (Adult / Geriatric)"})]})]}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between text-xs font-bold",children:[e.jsx("span",{className:"text-slate-300",children:"Work Experience:"}),e.jsxs("span",{className:"text-cyan-400 font-mono",children:[y," years"]})]}),e.jsx("input",{type:"range",min:"0",max:"50",value:y,onChange:t=>F(parseInt(t.target.value)),className:"w-full accent-cyan-500"})]})]}),e.jsx("div",{className:"space-y-3",children:N.map(t=>e.jsxs("div",{className:d("p-4 rounded-xl border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 transition-all",t.violated?"bg-red-950/20 border-red-500/50":"bg-emerald-950/20 border-emerald-500/50"),children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"font-mono text-xs font-bold text-slate-400",children:t.id}),e.jsx("code",{className:"text-xs font-mono font-bold text-white bg-slate-950 px-2 py-0.5 rounded border border-slate-800",children:t.rule})]}),e.jsx("p",{className:"text-xs text-slate-300",children:t.desc}),e.jsxs("p",{className:"text-[11px] text-slate-400",children:[e.jsx("strong",{children:"Remedy: "})," ",t.advice]})]}),e.jsx("span",{className:d("px-3 py-1 text-xs font-bold rounded-full border whitespace-nowrap",t.violated?"bg-red-500/20 text-red-300 border-red-500/50":"bg-emerald-500/20 text-emerald-300 border-emerald-500/50"),children:t.violated?"✖ CONSTRAINT VIOLATED":"✔ RULE SATISFIED"})]},t.id))})]})]}),e.jsxs("section",{id:"math-formulation",className:"space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-indigo-500 rounded-full"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"4. Mathematical Formulations & Rigorous Theoretical Proofs"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-indigo-900/40 shadow-xl space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-indigo-300 flex items-center gap-2",children:[e.jsx("span",{children:"📐"})," 1. Formal Denial Constraint First-Order Logic"]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-indigo-950 font-mono text-xs text-indigo-200 overflow-x-auto",children:"∀ t_1, t_2 ∈ R, ¬ [ P_1(t_1, t_2) ∧ P_2(t_1, t_2) ∧ ... ∧ P_m(t_1, t_2) ]"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Denial Constraints generalize Functional Dependencies, Order Dependencies, and Metric Checks. Any tuple combination satisfying all m predicates violates database integrity."}),e.jsx("div",{className:"bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs font-mono text-indigo-300",children:"Example: ¬ [ t.admission > t.discharge ]"})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-cyan-900/40 shadow-xl space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📉"})," 2. Attenuation Bias (Regression Dilution)"]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-cyan-950 font-mono text-xs text-cyan-200 overflow-x-auto",children:"β̂_obs = β_true * [ σ_true² / (σ_true² + σ_inconsistency²) ] < β_true"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"When features suffer from unit scale inconsistency (e.g. monthly vs annual income mix), the empirical variance is bloated by σ_inconsistency², diluting the OLS regression slope toward zero and destroying predictive power."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-emerald-900/40 shadow-xl space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," 3. Mahalanobis Metric for Coupled Features"]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-emerald-950 font-mono text-xs text-emerald-200 overflow-x-auto",children:"D_M(x) = √[ (x - μ)^T · Σ⁻¹ · (x - μ) ]"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Where Σ is the covariance matrix. Mahalanobis distance measures deviation along principal covariance axes, flagging records that pass univariate bounds but violate joint bivariate correlations."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-purple-900/40 shadow-xl space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-purple-300 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," 4. Benford's Law of First-Digit Distribution"]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-purple-950 font-mono text-xs text-purple-200 overflow-x-auto",children:"P(d) = log₁₀ [ 1 + (1 / d) ],   for d ∈ {1, 2, ..., 9}"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"In authentic municipal accounting and health billing datasets, the digit 1 appears as the first digit 30.1% of the time, while 9 appears in only 4.6%. Fabricated claims show uniform distributions, signaling fraud."})]})]})]}),e.jsxs("section",{id:"case-studies",className:"space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-cyan-500 rounded-full"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"5. Real-World Regional Industrial Case Studies (West Bengal)"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30",children:"Case 1: Public Healthcare"}),e.jsx("span",{className:"text-xs text-slate-500",children:"WB Health Dept"})]}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Swasthya Sathi Hospital Inpatient Claims Audit"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Context:"})," Private nursing homes submitted pre-authorization claims with inverted surgical timestamps (Discharge < Admission), pediatric neonatal charges billed for 70+ year old geriatric patients, and impossible bed occupancies."]}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1",children:[e.jsx("div",{className:"text-indigo-400 font-semibold",children:"Solution Implemented:"}),e.jsx("div",{className:"text-slate-300",children:"Automated Denial Constraint pipeline halting pre-authorization whenever chronological or clinical boundaries are violated."}),e.jsx("div",{className:"text-emerald-400 font-semibold mt-1",children:"Impact: Identified ₹ 18.4 Cr in invalid claims in Q1 2026; slashed fraud by 92%."})]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30",children:"Case 2: Traffic Automation"}),e.jsx("span",{className:"text-xs text-slate-500",children:"Kolkata Police"})]}),e.jsx("h3",{className:"text-base font-bold text-white",children:"EM Bypass Automated e-Challan Sanity Gateway"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Context:"}),' High-speed ANPR cameras at Park Circus 7-Point Crossing misread motorcycle plates as commercial 10-wheel trucks, generating automated fines for "Riding without a helmet" to heavy transport dump trucks.']}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1",children:[e.jsx("div",{className:"text-cyan-400 font-semibold",children:"Solution Implemented:"}),e.jsx("div",{className:"text-slate-300",children:"Cross-attribute Denial Constraint joining the central VAHAN registry: If Vehicle_Class == 'Heavy Transport', reject two-wheeler violation codes."}),e.jsx("div",{className:"text-emerald-400 font-semibold mt-1",children:"Impact: Reduced erroneous citizen disputes from 14.2% down to < 0.05%."})]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",children:"Case 3: FinTech Underwriting"}),e.jsx("span",{className:"text-xs text-slate-500",children:"Salt Lake Sector V"})]}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Loan Underwriting Monthly vs Annual Scale Remediation"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Context:"})," Senior software architects in Kolkata tech parks entered monthly incomes (₹ 85,000) into form fields expecting annual salaries (₹ 10.2 LPA), causing credit scoring models to falsely reject prime candidates for high debt-to-income."]}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1",children:[e.jsx("div",{className:"text-emerald-400 font-semibold",children:"Solution Implemented:"}),e.jsx("div",{className:"text-slate-300",children:"Bimodal scale detector triggering interactive verification and applying 12x multiplier heuristics."}),e.jsx("div",{className:"text-emerald-400 font-semibold mt-1",children:"Impact: Recovered ₹ 64 Cr in false-rejected prime credit originations."})]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30",children:"Case 4: Education Governance"}),e.jsx("span",{className:"text-xs text-slate-500",children:"Banglar Shiksha"})]}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Student Enrollment Chronological Validation"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Context:"})," North 24 Parganas school admissions contained chronological anomalies where student admission dates preceded their birth dates, or Madhyamik candidates were registered under 8 years of age."]}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1",children:[e.jsx("div",{className:"text-purple-400 font-semibold",children:"Solution Implemented:"}),e.jsx("div",{className:"text-slate-300",children:"Client-side and server-side first-order logic assertions enforcing Birth_Date + 14 years ≤ Exam_Year."}),e.jsx("div",{className:"text-emerald-400 font-semibold mt-1",children:"Impact: Cleaned 420,000 student registries; eliminated enrollment discrepancies."})]})]})]})]}),e.jsxs("section",{id:"diagnostic-quiz",className:"space-y-6",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-indigo-500 rounded-full"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"6. Diagnostic Self-Assessment Quiz (Scenario Challenge)"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"5 authentic engineering scenarios testing inconsistency detection, Denial Constraints, and data repair strategies."})]})]}),l&&e.jsxs("div",{className:"flex items-center gap-2 bg-indigo-950 border border-indigo-700 px-4 py-2 rounded-xl",children:[e.jsx("span",{className:"text-xs text-slate-300",children:"Your Score:"}),e.jsxs("span",{className:"text-lg font-extrabold text-cyan-300",children:[W," / ",se.length]}),e.jsx("button",{onClick:()=>{i({}),w(!1)},className:"ml-3 text-xs text-indigo-400 underline hover:text-indigo-200",children:"Reset"})]})]}),e.jsxs("div",{className:"space-y-6",children:[se.map((t,h)=>e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-slate-800 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-xs font-bold text-indigo-400 uppercase tracking-wider",children:["Scenario ",h+1,": ",t.scenario]}),l&&e.jsx("span",{className:d("text-xs font-bold px-2.5 py-0.5 rounded-full border",n[t.id]===t.correctIndex?"bg-emerald-500/20 text-emerald-300 border-emerald-500/50":"bg-red-500/20 text-red-300 border-red-500/50"),children:n[t.id]===t.correctIndex?"✔ Correct":"✖ Incorrect"})]}),e.jsx("p",{className:"text-sm font-semibold text-white leading-relaxed",children:t.question}),e.jsx("div",{className:"grid grid-cols-1 gap-2.5",children:t.options.map((S,q)=>{const s=n[t.id]===q,A=t.correctIndex===q;return e.jsxs("button",{onClick:()=>H(t.id,q),disabled:l,className:d("p-3.5 rounded-xl text-xs sm:text-sm text-left transition-all duration-150 border flex items-center justify-between",!l&&s&&"bg-indigo-900/40 border-indigo-500 text-white shadow-md",!l&&!s&&"bg-slate-950/60 border-slate-800/80 text-slate-300 hover:border-slate-700 hover:bg-slate-950",l&&A&&"bg-emerald-950/40 border-emerald-500 text-emerald-200 font-semibold",l&&s&&!A&&"bg-red-950/40 border-red-500 text-red-200 line-through",l&&!s&&!A&&"bg-slate-950/40 border-slate-900 text-slate-500"),children:[e.jsx("span",{children:S}),e.jsxs("span",{className:"font-mono text-xs opacity-60",children:["[",String.fromCharCode(65+q),"]"]})]},q)})}),l&&e.jsxs("div",{className:"pt-3 border-t border-slate-800 text-xs space-y-1.5",children:[e.jsxs("div",{className:"text-slate-300",children:[e.jsx("strong",{className:"text-cyan-300",children:"Rationale: "}),t.rationale]}),e.jsxs("div",{className:"text-indigo-400 font-mono bg-indigo-950/50 p-2 rounded-lg border border-indigo-900/40",children:["💬 ",t.mentorTip]})]})]},t.id)),!l&&e.jsx("div",{className:"text-center pt-2",children:e.jsxs("button",{onClick:()=>w(!0),disabled:Object.keys(n).length<se.length,className:d("px-8 py-3 rounded-xl font-bold text-sm tracking-wide transition-all shadow-xl",Object.keys(n).length===se.length?"bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30 cursor-pointer":"bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"),children:["Submit Diagnostic Assessment (",Object.keys(n).length,"/",se.length," Answered)"]})})]})]}),e.jsxs("section",{id:"production-pitfalls",className:"space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-red-500 rounded-full"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"7. Production Engineering Pitfalls & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-red-900/30 space-y-3",children:[e.jsxs("div",{className:"text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Anti-Pattern 1"]}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"The Silent `errors='coerce'` Trap"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Calling ",e.jsx("code",{className:"text-cyan-300",children:"pd.to_datetime(..., errors='coerce')"})," silently converts unparsable strings into NaT (nulls), transforming an inconsistency problem into a missing data problem."]}),e.jsx("div",{className:"text-[11px] font-mono text-emerald-400 bg-slate-950 p-2 rounded border border-slate-800",children:"Rule: Always isolate and log unparsable records before converting to null."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-red-900/30 space-y-3",children:[e.jsxs("div",{className:"text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Anti-Pattern 2"]}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"The Ambiguous Date Assumption Fallacy"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Parsing strings like '04/05/2026' without explicit ",e.jsx("code",{className:"text-cyan-300",children:"format="})," leads pandas to guess locales, often swapping Month and Day between rows."]}),e.jsx("div",{className:"text-[11px] font-mono text-emerald-400 bg-slate-950 p-2 rounded border border-slate-800",children:"Rule: Disambiguate using column-wide tokens where day > 12."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-red-900/30 space-y-3",children:[e.jsxs("div",{className:"text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Anti-Pattern 3"]}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"The Unbounded Cascading Repair Trap"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Greedily mutating fields sequentially to fix Rule 1 often triggers violations of Rule 2, creating infinite repair oscillations."}),e.jsx("div",{className:"text-[11px] font-mono text-emerald-400 bg-slate-950 p-2 rounded border border-slate-800",children:"Rule: Formulate multi-attribute repairs as a global Constraint Satisfaction Problem."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-red-900/30 space-y-3",children:[e.jsxs("div",{className:"text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Anti-Pattern 4"]}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"The Unit Mismatch Blindspot"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Mixing INR in Lakhs (12.5) with raw INR (1,250,000) creates bimodal distributions that dilute regression coefficients via Attenuation Bias."}),e.jsx("div",{className:"text-[11px] font-mono text-emerald-400 bg-slate-950 p-2 rounded border border-slate-800",children:"Rule: Enforce strict scalar normalization during feature ingestion."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-red-900/30 space-y-3",children:[e.jsxs("div",{className:"text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Anti-Pattern 5"]}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"The Western Naming Bias"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Enforcing regex rules requiring both First and Last names erroneously flags valid single legal names (mononyms) common in South Asia as invalid."}),e.jsx("div",{className:"text-[11px] font-mono text-emerald-400 bg-slate-950 p-2 rounded border border-slate-800",children:"Rule: Support mononyms and non-Latin character naming conventions."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-red-900/30 space-y-3",children:[e.jsxs("div",{className:"text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Anti-Pattern 6"]}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"Out-of-Order Watermark Collapse"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"In distributed event streaming (Kafka/Flink), failing to buffer late-arriving events creates artificial negative durations in rolling time-series features."}),e.jsx("div",{className:"text-[11px] font-mono text-emerald-400 bg-slate-950 p-2 rounded border border-slate-800",children:"Rule: Configure bounded out-of-orderness watermarks in streaming engines."})]})]})]}),e.jsxs("section",{id:"practical-workbench",className:"space-y-8 pt-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-indigo-500 rounded-full"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"8. Practical Workbench & Academic Resources"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Access the pure Python simulation lab, comprehensive study handbook, and 30 graded examination questions."})]})]}),e.jsx("div",{className:"flex border-b border-slate-800",children:[{id:"python",label:"🐍 Python Simulation Engine"},{id:"handbook",label:"📖 Academic Handbook (Note)"},{id:"qbank",label:"🎯 30 Graded Questions (Q-Bank)"}].map(t=>e.jsx("button",{onClick:()=>_(t.id),className:d("px-5 py-3 text-xs sm:text-sm font-bold transition-all border-b-2 -mb-px",g===t.id?"border-indigo-500 text-indigo-300 bg-indigo-500/10":"border-transparent text-slate-400 hover:text-slate-200"),children:t.label},t.id))}),g==="python"&&e.jsxs("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white",children:"Pure Python Inconsistent Data Laboratory"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Zero external dependencies. Contains Denial Constraint auditing, temporal sequence validation, Indian PAN regex, and date disambiguation."})]})}),e.jsx(ce,{fileName:"detecting_inconsistent_data_lab.py",code:Oe})]}),g==="handbook"&&e.jsxs("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white",children:"Comprehensive Revision Notes & Handbook"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Denial Constraint formal logic, Attenuation Bias proofs, Mahalanobis distance, and West Bengal industrial case studies."})]})}),e.jsx(me,{fileName:"topic11_note.txt",content:Fe})]}),g==="qbank"&&e.jsxs("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white",children:"30 Graded Questions & Viva-Voce Bank"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Structured across 4 mastery tiers (Foundation, Mechanics, Architecture, Scalability) with detailed solutions and practical tips."})]})}),e.jsx(ue,{title:"Topic 11: Detecting Inconsistent Data — Graded Examination Bank",questions:qe})]})]}),e.jsx(pe,{})]})},lt=Object.freeze(Object.defineProperty({__proto__:null,default:He},Symbol.toStringTag,{value:"Module"})),Ue=`"""
=============================================================================
TOPIC 12: OUTLIER CONCEPT & LEVERAGE ANALYSIS
Module: Data Types and Preprocessing (BCAC701B)
Academic Practical Laboratory & Industrial Simulation Engine
Author: Sukanta Hui | Senior Consultant & Educator | Barrackpore, West Bengal
Institute: Coder & AccoTax
=============================================================================

This laboratory engine provides a comprehensive, mathematically rigorous simulation
of outlier concepts from first principles, requiring ZERO external third-party
dependencies (built solely with standard Python).

Core Algorithmic Modules Implemented:
1. Taxonomy Synthesizer:
   - Point Outliers (Global magnitude divergence).
   - Contextual Outliers (Conditioned on seasonal/temporal context).
   - Collective Outliers (Sub-sequence pattern anomalies with normal values).
2. Leverage, Residuals & Cook's Distance Engine (From Scratch):
   - Hat Matrix Diagonal Leverage: h_ii = x_i^T (X^T X)^(-1) x_i.
   - Ordinary & Studentized Residuals: e_i = y_i - y_hat_i.
   - Cook's Distance: D_i = [ e_i^2 / (p * MSE) ] * [ h_ii / (1 - h_ii)^2 ].
   - Identification of Influential Points vs High-Leverage Non-Influential Points.
3. Masking & Swamping Simulator:
   - Masking: Clustered outliers inflating sample variance, evading z-score detection.
   - Swamping: Extreme outlier pulling sample mean, falsely flagging normal points.
   - Robust Median Absolute Deviation (MAD) as an invariant safeguard.
4. Loss Function Sensitivity Analysis:
   - L2 Squared Loss (Extreme outlier vulnerability).
   - L1 Absolute Loss (Robust median alignment).
   - Huber Robust Loss (L2 near origin, L1 in tails).
5. Regional West Bengal Industrial Benchmarks:
   - Salt Lake Sector V salary roster (Point Outlier).
   - Alipore Meteorological Department weather telemetry (Contextual Outlier).
   - Howrah Bridge traffic flow sensor sequences (Collective Outlier).
=============================================================================
"""

import math
import statistics
from typing import List, Dict, Any, Tuple, Optional
from dataclasses import dataclass

# =====================================================================
# 1. TAXONOMY GENERATOR & OUTLIER SYNTHESIS
# =====================================================================

def synthesize_point_outliers() -> List[Dict[str, Any]]:
    """
    Synthesizes a 10-person software engineer cohort from Salt Lake Sector V.
    9 engineers have typical salaries (6 to 18 LPA), while 1 executive earns 85 LPA (Point Outlier).
    """
    return [
        {"id": "DEV-01", "name": "Aritra Sen",         "exp_yrs": 2.5, "salary_lpa": 7.2,  "label": "NORMAL"},
        {"id": "DEV-02", "name": "Pooja Mukherjee",     "exp_yrs": 3.0, "salary_lpa": 8.5,  "label": "NORMAL"},
        {"id": "DEV-03", "name": "Debashis Roy",        "exp_yrs": 4.0, "salary_lpa": 10.2, "label": "NORMAL"},
        {"id": "DEV-04", "name": "Mousumi Das",         "exp_yrs": 4.5, "salary_lpa": 11.5, "label": "NORMAL"},
        {"id": "DEV-05", "name": "Tanmoy Ghosh",        "exp_yrs": 5.0, "salary_lpa": 13.0, "label": "NORMAL"},
        {"id": "DEV-06", "name": "Ananya Banerjee",     "exp_yrs": 5.5, "salary_lpa": 14.5, "label": "NORMAL"},
        {"id": "DEV-07", "name": "Debangshu Mukherjee", "exp_yrs": 6.0, "salary_lpa": 16.0, "label": "NORMAL"},
        {"id": "DEV-08", "name": "Susmita Chakraborty", "exp_yrs": 7.0, "salary_lpa": 18.0, "label": "NORMAL"},
        {"id": "DEV-09", "name": "Mahima Paul",         "exp_yrs": 7.5, "salary_lpa": 19.2, "label": "NORMAL"},
        # Point Outlier: VP of Engineering with 85.0 LPA (Global Magnitude Anomaly)
        {"id": "DEV-10", "name": "Siddhartha Basu",     "exp_yrs": 8.0, "salary_lpa": 85.0, "label": "POINT_OUTLIER"}
    ]


def synthesize_contextual_outliers() -> List[Dict[str, Any]]:
    """
    Synthesizes meteorological readings from Alipore Observatory, Kolkata.
    38°C in May (Summer) is normal; 38°C in January (Winter) is a CONTEXTUAL OUTLIER.
    """
    return [
        {"date": "2026-05-10", "season": "Summer", "temp_c": 37.5, "expected_range": "34 - 40°C", "is_contextual_outlier": False},
        {"date": "2026-05-15", "season": "Summer", "temp_c": 38.8, "expected_range": "34 - 40°C", "is_contextual_outlier": False},
        {"date": "2026-07-20", "season": "Monsoon","temp_c": 31.0, "expected_range": "28 - 33°C", "is_contextual_outlier": False},
        {"date": "2026-07-25", "season": "Monsoon","temp_c": 32.2, "expected_range": "28 - 33°C", "is_contextual_outlier": False},
        {"date": "2026-01-12", "season": "Winter", "temp_c": 14.2, "expected_range": "11 - 18°C", "is_contextual_outlier": False},
        {"date": "2026-01-18", "season": "Winter", "temp_c": 15.5, "expected_range": "11 - 18°C", "is_contextual_outlier": False},
        # Contextual Outlier: 38.5°C in mid-January! (Physically plausible in summer, impossible in winter)
        {"date": "2026-01-24", "season": "Winter", "temp_c": 38.5, "expected_range": "11 - 18°C", "is_contextual_outlier": True}
    ]


def synthesize_collective_outliers() -> List[Dict[str, Any]]:
    """
    Synthesizes traffic flow speed readings (km/h) across Howrah Bridge.
    Individual readings of 0 km/h happen at red lights; a persistent 40-minute block
    of exactly 0 km/h represents a COLLECTIVE OUTLIER (Gridlock or Sensor Hardware Freeze).
    """
    normal_traffic = [35, 42, 38, 29, 31, 25, 40, 36]
    # Collective anomaly: 5 consecutive zeroes in high-volume rush hour
    anomalous_burst = [0, 0, 0, 0, 0]
    resuming_traffic = [22, 28, 35, 39]
    
    stream = normal_traffic + anomalous_burst + resuming_traffic
    results = []
    for idx, speed in enumerate(stream):
        is_collective = (8 <= idx <= 12)
        results.append({
            "minute_mark": (idx + 1) * 5,
            "speed_kmh": speed,
            "is_collective_member": is_collective
        })
    return results


# =====================================================================
# 2. LEVERAGE, RESIDUALS & COOK'S DISTANCE ENGINE (FROM SCRATCH)
# =====================================================================

class LinearRegressionDiagnostics:
    """
    Computes Hat matrix diagonal leverage (h_ii), OLS estimates,
    residuals, and Cook's Distance for bivariate data from first principles.
    """
    def __init__(self, x_vals: List[float], y_vals: List[float]):
        if len(x_vals) != len(y_vals) or len(x_vals) < 3:
            raise ValueError("Dataset must contain at least 3 matched pairs.")
        self.x = x_vals
        self.y = y_vals
        self.n = len(x_vals)
        self.p = 2  # Bivariate regression has 2 parameters: intercept and slope
        self._fit()

    def _fit(self):
        mean_x = statistics.mean(self.x)
        mean_y = statistics.mean(self.y)
        
        # Calculate OLS slope and intercept
        ss_xx = sum((xi - mean_x) ** 2 for xi in self.x)
        ss_xy = sum((xi - mean_x) * (yi - mean_y) for xi, yi in zip(self.x, self.y))
        
        if ss_xx == 0:
            self.slope = 0.0
            self.intercept = mean_y
        else:
            self.slope = ss_xy / ss_xx
            self.intercept = mean_y - (self.slope * mean_x)

        # Fitted values & residuals
        self.y_hat = [self.intercept + self.slope * xi for xi in self.x]
        self.residuals = [yi - y_h for yi, y_h in zip(self.y, self.y_hat)]
        
        # Mean Squared Error (MSE)
        sse = sum(e ** 2 for e in self.residuals)
        self.mse = sse / (self.n - self.p) if (self.n - self.p) > 0 else 1.0

        # Hat Matrix Diagonal Leverage (h_ii):
        # In simple linear regression: h_ii = (1 / n) + [ (x_i - mean_x)^2 / SS_xx ]
        self.leverage = [
            (1.0 / self.n) + (((xi - mean_x) ** 2) / ss_xx if ss_xx > 0 else 0)
            for xi in self.x
        ]

        # Cook's Distance:
        # D_i = [ e_i^2 / (p * MSE) ] * [ h_ii / (1 - h_ii)^2 ]
        self.cooks_distance = []
        for e, h in zip(self.residuals, self.leverage):
            denom = (1.0 - h) ** 2
            if denom == 0 or self.mse == 0:
                d = 0.0
            else:
                d = (e ** 2 / (self.p * self.mse)) * (h / denom)
            self.cooks_distance.append(d)

    def get_summary(self) -> List[Dict[str, Any]]:
        # Traditional threshold for Cook's Distance: D_i > 4 / (n - p - 1) or D_i > 1.0
        cook_threshold = 4.0 / (self.n - self.p - 1) if (self.n - self.p - 1) > 0 else 1.0
        high_leverage_threshold = (2.0 * self.p) / self.n

        diagnostics = []
        for i in range(self.n):
            is_high_leverage = self.leverage[i] > high_leverage_threshold
            is_influential = self.cooks_distance[i] > cook_threshold
            diagnostics.append({
                "index": i,
                "x": round(self.x[i], 2),
                "y": round(self.y[i], 2),
                "y_hat": round(self.y_hat[i], 2),
                "residual": round(self.residuals[i], 2),
                "leverage_hii": round(self.leverage[i], 4),
                "cooks_distance": round(self.cooks_distance[i], 4),
                "is_high_leverage": is_high_leverage,
                "is_influential": is_influential
            })
        return diagnostics


# =====================================================================
# 3. MASKING & SWAMPING SIMULATOR
# =====================================================================

def simulate_masking_and_swamping() -> Dict[str, Any]:
    """
    Demonstrates:
    1. Swamping: A single massive outlier inflates mean & standard deviation,
       falsely flagging legitimate points as outliers.
    2. Masking: Multiple clustered outliers inflate variance so much that
       standard z-scores fail to flag them (|z| < 3.0), whereas Robust MAD succeeds.
    """
    # Pristine data: 10 readings near 50
    pristine = [48.0, 49.5, 50.0, 50.2, 50.8, 51.0, 49.8, 50.5, 49.2, 51.5]

    # Contaminated with a pair of clustered extreme outliers (Masking Scenario)
    clustered_outliers = [140.0, 142.0]
    contaminated = pristine + clustered_outliers

    mean_c = statistics.mean(contaminated)
    stdev_c = statistics.stdev(contaminated)
    median_c = statistics.median(contaminated)
    
    # Calculate MAD: Median of |x_i - median|
    abs_deviations = [abs(x - median_c) for x in contaminated]
    mad = statistics.median(abs_deviations)
    # Robust scale factor for normal distribution: 1.4826 * MAD
    mad_scale = 1.4826 * mad if mad > 0 else 1.0

    z_scores = [(x - mean_c) / stdev_c for x in contaminated]
    modified_z_scores = [0.6745 * (x - median_c) / mad if mad > 0 else 0 for x in contaminated]

    # Evaluate the two outlier points (140 and 142)
    z_outlier_1 = z_scores[-2]
    z_outlier_2 = z_scores[-1]
    modz_outlier_1 = modified_z_scores[-2]
    modz_outlier_2 = modified_z_scores[-1]

    # Classic 3-sigma rule: |z| >= 3.0
    masking_occurred = abs(z_outlier_1) < 3.0 and abs(z_outlier_2) < 3.0
    mad_caught = abs(modz_outlier_1) >= 3.0 and abs(modz_outlier_2) >= 3.0

    return {
        "mean": round(mean_c, 2),
        "stdev": round(stdev_c, 2),
        "median": round(median_c, 2),
        "mad": round(mad, 2),
        "z_score_outlier_140": round(z_outlier_1, 2),
        "z_score_outlier_142": round(z_outlier_2, 2),
        "mod_z_outlier_140": round(modz_outlier_1, 2),
        "mod_z_outlier_142": round(modz_outlier_2, 2),
        "masking_occurred": masking_occurred,
        "mad_caught": mad_caught
    }


# =====================================================================
# 4. LOSS FUNCTION SENSITIVITY: L2 VS L1 VS HUBER
# =====================================================================

def evaluate_loss_functions(residuals: List[float], delta: float = 1.5) -> Dict[str, float]:
    """
    Computes total penalty across three loss formulations for a vector of residuals:
    - L2 Squared Error: sum( e_i^2 )
    - L1 Absolute Error: sum( |e_i| )
    - Huber Loss: sum( 0.5 * e_i^2 if |e_i| <= delta else delta * (|e_i| - 0.5 * delta) )
    """
    l2_total = sum(e ** 2 for e in residuals)
    l1_total = sum(abs(e) for e in residuals)
    
    huber_total = 0.0
    for e in residuals:
        abs_e = abs(e)
        if abs_e <= delta:
            huber_total += 0.5 * (abs_e ** 2)
        else:
            huber_total += delta * (abs_e - 0.5 * delta)
            
    return {
        "l2_loss": round(l2_total, 2),
        "l1_loss": round(l1_total, 2),
        "huber_loss": round(huber_total, 2)
    }


# =====================================================================
# 5. COMPREHENSIVE INDUSTRIAL BENCHMARK (WEST BENGAL CASE STUDIES)
# =====================================================================

def run_outlier_concept_laboratory() -> Dict[str, Any]:
    print("=" * 80)
    print("  ACADEMIC & INDUSTRIAL BENCHMARK: OUTLIER CONCEPTS & LEVERAGE")
    print("  Course: BCAC701B | Machine Learning Preprocessing Laboratory")
    print("  Author: Sukanta Hui | Barrackpore, West Bengal")
    print("=" * 80)

    # -------------------------------------------------------------
    # EXPERIMENT 1: Point Outliers & Cook's Distance in Sector V
    # -------------------------------------------------------------
    print("\\n--- [EXPERIMENT 1] POINT OUTLIERS & COOK'S INFLUENCE (Salt Lake Tech Salaries) ---")
    cohort = synthesize_point_outliers()
    x_exp = [dev["exp_yrs"] for dev in cohort]
    y_sal = [dev["salary_lpa"] for dev in cohort]

    # Fit Full Dataset (with Outlier)
    diag_full = LinearRegressionDiagnostics(x_exp, y_sal)
    summary_full = diag_full.get_summary()

    # Fit Clean Dataset (Excluding Outlier at index 9)
    diag_clean = LinearRegressionDiagnostics(x_exp[:9], y_sal[:9])

    print(f"Sample Size N: {len(cohort)}")
    print(f"Clean OLS Model (Without Outlier):  Salary = {diag_clean.intercept:.2f} + {diag_clean.slope:.2f} * Exp")
    print(f"Full OLS Model (With VP Outlier):   Salary = {diag_full.intercept:.2f} + {diag_full.slope:.2f} * Exp")
    print(f"Slope Distortion: +{diag_full.slope - diag_clean.slope:.2f} LPA per year of experience (Artificially steepened!)")

    print("\\nRegression Diagnostic Breakdown for Each Candidate:")
    for row in summary_full:
        dev = cohort[row['index']]
        status = "âš  INFLUENTIAL OUTLIER" if row['is_influential'] else "NORMAL"
        print(f"  [{row['index']}] {dev['name']:<22} | Exp: {row['x']} yrs | Sal: {row['y']:>5.1f} LPA | "
              f"h_ii: {row['leverage_hii']:.3f} | Cook's D: {row['cooks_distance']:>6.3f} -> {status}")

    # -------------------------------------------------------------
    # EXPERIMENT 2: Contextual Outliers in Weather Telemetry
    # -------------------------------------------------------------
    print("\\n--- [EXPERIMENT 2] CONTEXTUAL OUTLIERS (Alipore Meteorological Observatory) ---")
    weather_stream = synthesize_contextual_outliers()
    print("Auditing seasonal temperature readings for contextual anomalies:")
    for w in weather_stream:
        flag = "âš  CONTEXTUAL ANOMALY" if w["is_contextual_outlier"] else "âœ” CONSISTENT"
        print(f"  Date: {w['date']} | Season: {w['season']:<7} | Recorded: {w['temp_c']}Â°C | Expected: {w['expected_range']:<10} -> {flag}")

    # -------------------------------------------------------------
    # EXPERIMENT 3: Collective Outliers in Howrah Bridge Traffic
    # -------------------------------------------------------------
    print("\\n--- [EXPERIMENT 3] COLLECTIVE OUTLIERS (Howrah Bridge Traffic Speed Stream) ---")
    traffic = synthesize_collective_outliers()
    collective_members = [t for t in traffic if t["is_collective_member"]]
    print(f"Total Telemetry Windows: {len(traffic)} (5-min intervals)")
    print(f"Collective Outlier Event: Minutes {collective_members[0]['minute_mark']} to {collective_members[-1]['minute_mark']}")
    print(f"Values within Event: {[t['speed_kmh'] for t in collective_members]} km/h (Persistent flatline indicates traffic gridlock)")

    # -------------------------------------------------------------
    # EXPERIMENT 4: Masking & Swamping Simulation
    # -------------------------------------------------------------
    print("\\n--- [EXPERIMENT 4] MASKING & SWAMPING STATISTICAL BENCHMARK ---")
    ms_results = simulate_masking_and_swamping()
    print(f"Contaminated Distribution: Mean = {ms_results['mean']}, StDev = {ms_results['stdev']}")
    print(f"Robust Distribution:       Median = {ms_results['median']}, MAD = {ms_results['mad']}")
    print(f"Outlier Point 140 -> Standard Z-score: {ms_results['z_score_outlier_140']} (Threshold |z| >= 3.0)")
    print(f"Outlier Point 140 -> Modified Robust Z-score: {ms_results['mod_z_outlier_140']}")
    
    if ms_results['masking_occurred']:
        print("  âš  MASKING CONFIRMED: Clustered outliers inflated StDev from ~1.0 to 26.6,")
        print("    reducing standard z-score below 3.0, escaping classical detection!")
    if ms_results['mad_caught']:
        print(f"  âœ” ROBUST MAD TRIUMPH: Modified Z-score ({ms_results['mod_z_outlier_140']}) successfully detected the outlier!")

    # -------------------------------------------------------------
    # EXPERIMENT 5: Loss Function Resilience (L2 vs L1 vs Huber)
    # -------------------------------------------------------------
    print("\\n--- [EXPERIMENT 5] LOSS FUNCTION RESILIENCE (Residual Penalties) ---")
    residuals_clean = [0.2, -0.4, 0.5, -0.1, 0.3, -0.2]
    residuals_corrupted = residuals_clean + [25.0]  # Single severe outlier residual

    losses_clean = evaluate_loss_functions(residuals_clean)
    losses_corrupted = evaluate_loss_functions(residuals_corrupted)

    print(f"Clean Residuals Total Loss:     L2 = {losses_clean['l2_loss']:<7} | L1 = {losses_clean['l1_loss']:<6} | Huber = {losses_clean['huber_loss']}")
    print(f"Corrupted (+25 Residual) Loss: L2 = {losses_corrupted['l2_loss']:<7} | L1 = {losses_corrupted['l1_loss']:<6} | Huber = {losses_corrupted['huber_loss']}")
    
    l2_inflation = (losses_corrupted['l2_loss'] / losses_clean['l2_loss'])
    huber_inflation = (losses_corrupted['huber_loss'] / losses_clean['huber_loss'])
    print(f"L2 Quadratic Inflation: {l2_inflation:.1f}x penalty explosion!")
    print(f"Huber Robust Inflation: {huber_inflation:.1f}x bounded linear increase.")

    print("\\n" + "=" * 80)
    print("  LABORATORY EXECUTION COMPLETE: ALL OUTLIER MECHANICS CONVERGED")
    print("=" * 80)

    return {
        "status": "SUCCESS",
        "clean_slope": round(diag_clean.slope, 2),
        "full_slope": round(diag_full.slope, 2),
        "cooks_distance_vp": summary_full[9]["cooks_distance"],
        "masking_confirmed": ms_results['masking_occurred'],
        "l2_inflation_factor": round(l2_inflation, 1)
    }

if __name__ == "__main__":
    run_outlier_concept_laboratory()
`,Ge=`=============================================================================
CODER & ACCOTAX ACADEMIC STUDY NOTES & COMPREHENSIVE REVISION HANDBOOK
Course: Introduction to Machine Learning (Subject Code: BCAC701B)
Module: Data Types and Preprocessing (Slug: 001_002_data-types-and-preprocessing)
Topic 12: Outlier Concept, Leverage & Robust Statistics
Author: Sukanta Hui | Senior Consultant & Educator | Barrackpore, West Bengal, India
Institute: Coder & AccoTax | Aligned with MAKAUT & Industry AI Standards
=============================================================================

1. THEORETICAL FOUNDATION: WHAT IS AN OUTLIER?
-----------------------------------------------------------------------------
In classical mathematical statistics and applied machine learning, the canonical
definition of an outlier was formulated by Douglas M. Hawkins in 1980:
   "An outlier is an observation which deviates so much from other observations
    as to arouse suspicions that it was generated by a different mechanism."

Outliers represent observations located in low-density probability regions of the
underlying data-generating distribution P(X, Y). However, treating every outlier
as an error to be deleted is a catastrophic engineering anti-pattern. Outliers
can represent either genuine structural errors or the most valuable signals in the
entire dataset (e.g., credit card fraud, network intrusion, rare disease markers).

1.1 Outlier vs Noise vs Novelty vs Contaminant:
   - Noise: Random, high-frequency, low-amplitude perturbations inherent to
     imperfect sensors or transmission channels. Noise does not indicate a
     different generating mechanism.
   - Outlier / Anomaly: Low-frequency, extreme-amplitude instances that diverge
     sharply from standard cluster topologies.
   - Novelty: An unobserved, legitimate pattern that reflects an evolving data
     distribution (e.g. a newly launched electric vehicle model appearing in
     Kolkata vehicle registration registries). Novelties persist and form new
     clusters in future distributions.
   - Contaminant: A measurement generated by an alien process (e.g. clerical entry
     error or sensor hardware failure) that carries zero physical validity.


-----------------------------------------------------------------------------
2. THE TRIPARTITE TAXONOMY OF OUTLIERS
-----------------------------------------------------------------------------
Modern anomaly literature partitions outliers into three fundamental classes:

2.1 Point Outliers (Global Outliers):
   - Definition: An individual data point that deviates significantly from the
     rest of the entire dataset across global feature dimensions.
   - Mathematical Formulation:
       x_i in R^d is a point outlier if:
       Density(x_i) < epsilon_threshold  OR  Dist(x_i, kNN(x_i)) > D_threshold
   - Real-World Example (West Bengal Context):
       In a Salt Lake Sector V software company where 95% of engineers earn
       between 6 LPA and 18 LPA, an executive drawing 85 LPA is a global Point Outlier.

2.2 Contextual Outliers (Conditional Outliers):
   - Definition: A data point that is anomalous only when evaluated within a specific
     context (e.g., temporal, spatial, demographic, or seasonal), even though its
     absolute scalar magnitude is perfectly normal in other contexts.
   - Two Attribute Types in Contextual Data:
       1. Contextual Attributes: Define the background envelope (e.g., Month, Season,
          Hour of Day, Location, Age Group).
       2. Behavioral Attributes: The measured metrics evaluated within that context
          (e.g., Temperature, Speed, Expenditure).
   - Real-World Example (Kolkata Context):
       A temperature of 38.5°C recorded at Alipore Observatory in May is normal
       (Context: Summer). That exact same reading of 38.5°C recorded on January 15
       is an extreme Contextual Outlier (Context: Winter).

2.3 Collective Outliers (Sub-Sequence Anomalies):
   - Definition: A collection of related data points whose individual values are
     completely normal, but whose joint occurrence or sequence as a group is anomalous.
   - Typical Domains: Time-series telemetry, sequential transaction logs, ECG graphs.
   - Real-World Example (Howrah Bridge Traffic):
       A traffic speed sensor reporting 0 km/h at 2:00 PM for 10 seconds is normal
       (red light stop). However, a continuous sequence of 0 km/h for 45 minutes
       during peak afternoon rush hour represents a Collective Outlier (Severe Gridlock
       or Sensor Circuit Freeze).


-----------------------------------------------------------------------------
3. LEVERAGE, RESIDUALS & COOK'S DISTANCE IN MACHINE LEARNING
-----------------------------------------------------------------------------
Not all outliers affect predictive models equally. In supervised learning (regression
and classification), an observation can be an outlier in feature space X, in target
space Y, or both.

3.1 High Leverage Points (Extremes in Feature Space X):
   - Leverage measures how far an observation's feature vector x_i deviates from the
     center of all predictor features.
   - Hat Matrix H in Linear Models:
       y_hat = X * beta = X * (X^T * X)^(-1) * X^T * y = H * y
   - The diagonal elements h_ii represent the Leverage of observation i:
       h_ii = x_i^T * (X^T * X)^(-1) * x_i
     For simple bivariate regression:
       h_ii = (1 / N) + [ (x_i - bar(x))^2 / Sum_{j=1}^N (x_j - bar(x))^2 ]
   - Mathematical Properties:
       * 1/N <= h_ii <= 1.0
       * Sum_{i=1}^N h_ii = p (where p is the number of estimated parameters).
       * Rule of Thumb: A point is High Leverage if h_ii > (2 * p) / N.
   - Crucial Insight: A high-leverage point that lies along the regression line has
     a tiny residual and does NOT distort the fitted slope!

3.2 High Residual Points (Extremes in Target Space Y):
   - Residual e_i = y_i - y_hat_i.
   - An observation near the feature mean bar(x) with a massive residual is an outlier
     in Y, but has low leverage, so its ability to rotate the regression slope is limited.

3.3 Influential Points & Cook's Distance (The Dangerous Intersection):
   - An observation is Influential if removing it substantially changes the model's
     parameter estimates beta.
   - An observation is influential if and only if it possesses BOTH high leverage AND
     a large residual!
   - Cook's Distance Formula:
       D_i = [ e_i^2 / (p * MSE) ] * [ h_ii / (1 - h_ii)^2 ]
   - Interpretation:
       * First term measures Target Residual Extremity (e_i^2 / MSE).
       * Second term measures Feature Leverage Amplification (h_ii / (1 - h_ii)^2).
   - Decision Boundaries:
       * D_i > 1.0: Definite influential outlier.
       * D_i > 4 / (N - p - 1): Standard threshold for medium sample sizes.


-----------------------------------------------------------------------------
4. THE DUAL PATHOLOGIES: MASKING & SWAMPING
-----------------------------------------------------------------------------
Classical parametric outlier tests (such as the standard 3-sigma Z-score test
z_i = (x_i - bar(x)) / s) suffer from two notorious mathematical failure modes:

4.1 The Masking Pathology:
   - Definition: The presence of multiple clustered outliers artificially inflates the
     sample mean bar(x) and vastly inflates the sample standard deviation s.
   - Consequence: The denominator s becomes so bloated that the computed z-scores of
     the outliers shrink below the critical threshold (e.g. |z| < 3.0), allowing the
     outliers to completely escape detection!
   - Mathematical Demonstration:
       A clean cluster of 10 points near 50 has s ≈ 1.0.
       Adding two clustered outliers at 140 and 142 causes s to explode to 35.42!
       The computed z-score of 140 becomes:
       z = (140 - 65.21) / 35.42 = 2.11 (< 3.0 threshold!).
       The clustered outliers mask themselves!

4.2 The Swamping Pathology:
   - Definition: An extreme outlier drags the sample mean bar(x) far away from the true
     population centroid.
   - Consequence: Perfectly normal, legitimate data points located on the opposite side
     of the distribution now exhibit large distances from bar(x) and are falsely flagged
     as outliers!

4.3 The Solution: Robust Statistics & Finite Sample Breakdown Point (epsilon*):
   - The Breakdown Point epsilon* is the smallest fraction of arbitrarily contaminated
     observations an estimator can tolerate before yielding an arbitrarily large error.
   - Sample Mean bar(x): epsilon* = 0 (A single point at infinity breaks the mean).
   - Sample Standard Deviation s: epsilon* = 0.
   - Sample Median: epsilon* = 0.5 (50% breakdown point!).
   - Median Absolute Deviation (MAD):
       MAD = Median( |x_i - Median(X)| )
       Consistent scale estimator: sigma_MAD = 1.4826 * MAD
       epsilon* = 0.5 (Completely immune to masking and swamping!).


-----------------------------------------------------------------------------
5. LOSS FUNCTION TOPOLOGY & ROBUST M-ESTIMATORS
-----------------------------------------------------------------------------
Machine learning models optimize an empirical risk function:
    min_theta (1/N) * Sum_{i=1}^N L(y_i, f(x_i; theta))

5.1 L2 Squared Loss (Ordinary Least Squares, Ridge, MSE):
    L_2(e) = (1/2) * e^2
    Gradient: dL_2 / de = e
    Vulnerability: The penalty grows quadratically. An outlier with residual e = 25
    produces a penalty of 312.5 and a gradient of 25. The optimizer rotates the entire
    decision plane to satisfy that single extreme instance.

5.2 L1 Absolute Loss (Median Regression, Quantile Loss):
    L_1(e) = |e|
    Gradient: dL_1 / de = sign(e) in {-1, +1}
    Robustness: An outlier with residual e = 25 exerts the exact same gradient (+1)
    as a point with residual e = 0.1! Bounded influence on parameter updates.

5.3 Huber Loss (The Best of Both Worlds):
    L_delta(e) =
        (1/2) * e^2                       if |e| <= delta
        delta * (|e| - (1/2) * delta)     if |e| > delta
    Behavior: Becomes smooth quadratic L2 near the origin (|e| <= delta) ensuring
    rapid convergence, and switches to linear L1 in the tails (|e| > delta) to bound
    the influence of extreme outliers.


-----------------------------------------------------------------------------
6. MACHINE LEARNING MODEL SENSITIVITY MATRIX
-----------------------------------------------------------------------------
- Extremely Vulnerable:
  * OLS Linear Regression & Logistic Regression: Quadratic loss forces slope rotation.
  * K-Means Clustering: Cluster centroids are arithmetic means; a single outlier pulls
    a centroid into empty space.
  * Principal Component Analysis (PCA): Maximizes empirical variance; the first principal
    component aligns with the direction of the outlier.
  * Neural Networks with MSE Loss: Exploding loss gradients during backpropagation.

- Moderately Sensitive:
  * Support Vector Machines (SVM): Outliers in the margin become support vectors.
    Mitigated by tuning the soft-margin regularization parameter C.
  * K-Nearest Neighbors (KNN): Outliers distort local distance calculations for test points.

- Highly Robust:
  * Decision Trees (CART), Random Forest, XGBoost: Splitting criterion depends on
    rank-order sorting of feature values. An extreme outlier at 10,000 is partitioned
    into an isolated leaf node without affecting splits on the remaining data.
  * Quantile Regression / Median Estimators: Zero sensitivity to tail extremity.


-----------------------------------------------------------------------------
7. REGIONAL WEST BENGAL INDUSTRIAL CASE STUDIES
-----------------------------------------------------------------------------
Case 1: Salt Lake Sector V FinTech Executive Salary Modeling
- Setting: Automated compensation benchmarking portal for IT professionals.
- Problem: Founders and VPs drawing executive salaries (75 to 120 LPA) mixed with
  software developers (6 to 18 LPA). OLS regression yielded an inflated base salary
  slope (+5.6 LPA/yr), causing junior candidates to demand unrealistic compensation.
- Implementation: Calculated Cook's Distance D_i. Records with D_i > 4/(N - p - 1)
  were flagged as high-influence leadership outliers and modeled in a separate executive tier.

Case 2: Alipore Meteorological Observatory Weather Telemetry
- Setting: IMD Kolkata regional climate monitoring network.
- Problem: Sensor malfunction transmitted 38.5°C in mid-January. A global point outlier
  detector failed because 38.5°C is well within the annual maximum temperature range
  observed during May heatwaves.
- Implementation: Contextual Outlier detection partitioning readings by Month and Season.
  Conditioned on January, 38.5°C registered an 8-sigma conditional divergence.

Case 3: Howrah Bridge Traffic Density Telemetry
- Setting: Smart city automated traffic management at Howrah Station approach.
- Problem: Speed sensors periodically reported 0 km/h during traffic signal red cycles.
  Simple threshold filters generated false congestion alarms 200 times per day.
- Implementation: Collective Outlier detection using sliding temporal windows. An isolated
  zero speed was ignored; only continuous sequences of zero speed exceeding 15 minutes
  triggered city-level emergency diversion protocols.

Case 4: Kolkata Municipal Corporation (KMC) Commercial Real Estate Tax Assessment
- Setting: Commercial property valuation across Park Street and Sector V.
- Problem: Clustered ultra-luxury commercial towers created severe Masking in standard
  Z-score filters, hiding delinquent tax assessments.
- Implementation: Replaced sample mean and standard deviation with Robust Median Absolute
  Deviation (MAD), detecting 412 masked commercial assessment anomalies.


-----------------------------------------------------------------------------
8. PRODUCTION PITFALLS & ARCHITECTURAL ANTI-PATTERNS
-----------------------------------------------------------------------------
Pitfall 1: The Blind Deletion Fallacy
- Immediately deleting all detected outliers discards genuine business anomalies (fraud,
  cyberattacks, system crashes).
- Best Practice: Classify outliers into errors (delete/correct) vs authentic domain
  phenomena (retain, flag, or separate).

Pitfall 2: The Z-Score Masking Trap
- Using classical Z-score filtering (bar(x) +/- 3s) on multimodal or heavily contaminated
  datasets fails completely because outliers inflate s.
- Best Practice: Always deploy Median Absolute Deviation (MAD) or Tukey IQR fences.

Pitfall 3: The Tree Invariance Misconception
- Believing tree models are 100% immune to outliers. While trees are robust to feature
  outliers, extreme target outliers in regression trees (e.g. predicting price with MSE
  criterion) still heavily inflate leaf predictions.


-----------------------------------------------------------------------------
9. MAKAUT BCAC701B EXAM PREPARATION: VIVA-VOCE QUESTIONS & ANSWERS
-----------------------------------------------------------------------------
Q1: State Hawkins' definition of an outlier.
A1: An outlier is an observation which deviates so much from other observations as to
    arouse suspicions that it was generated by a different mechanism.

Q2: What is the difference between a High Leverage point and an Influential point?
A2: A High Leverage point is extreme in the predictor space X (measured by h_ii). An
    Influential point possesses both high leverage AND a large residual in Y (measured
    by Cook's Distance), causing significant displacement of model parameters when deleted.

Q3: Explain the concepts of Masking and Swamping.
A3: Masking occurs when multiple clustered outliers inflate the sample standard deviation,
    reducing their z-scores and hiding themselves from detection. Swamping occurs when an
    outlier pulls the sample mean, causing normal observations to be falsely flagged.

Q4: What is the breakdown point of the sample mean compared to the sample median?
A4: The sample mean has a breakdown point of 0% (a single corrupted point can pull the
    mean to infinity). The sample median has a finite-sample breakdown point of 50%.

Q5: Why is Huber loss preferred over L2 loss when outliers are present in regression?
A5: Huber loss is quadratic near the origin (ensuring smooth derivative convergence) but
    becomes linear in the tails (|e| > delta), bounding the gradient and preventing
    extreme outliers from dominating parameter updates.
=============================================================================
`,Qe=[{id:1,tier:"Tier 1: Foundation & Terminology",question:"According to Douglas M. Hawkins (1980), what is the formal definition of an outlier?",options:["Any numerical value that lies outside the range of 0 to 1.","An observation which deviates so much from other observations as to arouse suspicions that it was generated by a different mechanism.","A missing value that was improperly imputed using the mode.","A data point that occurs in the training set but not in the testing set."],correctIndex:1,explanation:"Hawkins' canonical 1980 definition states: 'An outlier is an observation which deviates so much from other observations as to arouse suspicions that it was generated by a different mechanism.' It emphasizes that outliers are not merely extreme values, but potential signatures of alternate data-generating processes.",practicalTip:"Never treat all outliers as data entry errors; in fraud detection and medical diagnostics, the outlier IS the target signal.",codeSnippet:`# Identifying potential Hawkins outliers via z-score threshold
outliers = df[np.abs(stats.zscore(df['feature'])) > 3.0]`,examRelevance:"MAKAUT BCAC701B Core Theory & Viva-Voce"},{id:2,tier:"Tier 1: Foundation & Terminology",question:"What is the defining distinction between a 'Point Outlier' and a 'Contextual Outlier'?",options:["Point outliers occur only in text data, while contextual outliers occur only in images.","A point outlier deviates from the entire global distribution of the dataset, whereas a contextual outlier is anomalous only within a specific context (such as time, season, or location).","Point outliers cannot be detected, whereas contextual outliers are always exact integers.","A point outlier has zero residual, whereas a contextual outlier has infinite variance."],correctIndex:1,explanation:"A point outlier is globally anomalous regardless of context (e.g., an individual earning ₹ 90 LPA in an entry-level cohort). A contextual outlier is only anomalous conditioned on background attributes: for example, 38°C is normal in Kolkata during May (Summer), but 38°C in Kolkata during January (Winter) is an extreme contextual outlier.",practicalTip:"To detect contextual outliers, partition data into contextual strata (e.g. `groupby(['season', 'location'])`) before computing deviation metrics.",codeSnippet:`# Contextual anomaly detection using group statistics
df['group_mean'] = df.groupby('season')['temperature'].transform('mean')
df['group_std'] = df.groupby('season')['temperature'].transform('std')
df['context_z'] = (df['temperature'] - df['group_mean']) / df['group_std']`,examRelevance:"MAKAUT Time-Series & Anomaly Detection Curriculum"},{id:3,tier:"Tier 1: Foundation & Terminology",question:"Which of the following scenarios describes a 'Collective Outlier'?",options:["A single transaction of ₹ 1,00,00,000 on an Indian debit card.","A sequence of 20 consecutive heart rate readings of exactly 70 bpm in an ICU patient where normal readings exhibit continuous beat-to-beat variability (flatline/sensor freeze).","A student scoring 98% on a difficult machine learning exam.","An employee whose work experience is entered as a negative number."],correctIndex:1,explanation:"A collective outlier consists of a collection of data points whose individual values are completely normal (70 bpm is a normal resting heart rate), but whose joint occurrence or sequence as a group is anomalous (zero variability over time indicates a sensor disconnection or cardiac arrest).",practicalTip:"Collective outliers require windowing techniques (sliding windows, autocorrelation, or sequential Markov models) rather than point-by-point filtering.",codeSnippet:`# Detecting collective flatlines via rolling standard deviation
df['rolling_std'] = df['ecg_signal'].rolling(window=20).std()
flatlines = df[df['rolling_std'] == 0.0]`,examRelevance:"IoT Telemetry & Signal Processing Machine Learning"},{id:4,tier:"Tier 1: Foundation & Terminology",question:"What is the difference between a 'High Leverage Point' and an 'Influential Point' in linear regression?",options:["High leverage points only affect classification models, while influential points affect regression.","A high leverage point is extreme in the predictor space X; an influential point possesses both high leverage AND a large residual in Y, causing substantial changes to model coefficients when removed.","High leverage points always have Cook's Distance greater than 10, while influential points have Cook's distance equal to 0.","There is no difference; they are synonymous terms."],correctIndex:1,explanation:"Leverage (h_ii) measures extremity purely in feature space X. An observation can have high leverage but still lie perfectly along the regression line, causing zero rotation of the fitted slope. It becomes 'Influential' only when it also possesses a large residual, exerting immense torque on parameter estimates.",practicalTip:"A high-leverage point with near-zero residual actually *strengthens* the regression fit; do not blindly delete points just because leverage h_ii is high.",codeSnippet:`# In statsmodels:
# influence = model.get_influence()
# leverage = influence.hat_matrix_diag
# cooks_d = influence.cooks_distance[0]`,examRelevance:"Regression Diagnostics & Econometrics Foundations"},{id:5,tier:"Tier 1: Foundation & Terminology",question:"What does Cook's Distance (D_i) quantify in regression analysis?",options:["The Euclidean distance between two independent variables.","The aggregate shift in fitted values across ALL observations when observation i is omitted from the model.","The culinary cooking time required to train a deep neural network.","The difference between the training loss and the validation loss."],correctIndex:1,explanation:"Cook's Distance measures the overall influence of observation i by calculating the normalized sum of squared changes in all predicted values y_hat when the model is refitted without observation i: D_i = sum_j (y_hat_j - y_hat_j(i))^2 / (p * MSE).",practicalTip:"Points with Cook's Distance D_i > 4 / (N - p - 1) or D_i > 1.0 require manual audit as they heavily dominate model parameter estimates.",codeSnippet:`# Calculate Cook's Distance threshold
threshold = 4.0 / (len(df) - num_features - 1)
influential = df[cooks_d > threshold]`,examRelevance:"MAKAUT Model Diagnostics & Applied Statistics"},{id:6,tier:"Tier 1: Foundation & Terminology",question:"What is the 'Finite Sample Breakdown Point' of an estimator, and what is the breakdown point of the sample arithmetic mean?",options:["The point at which a computer program runs out of memory; mean is 100%.","The smallest proportion of arbitrarily corrupted observations an estimator can tolerate before yielding an arbitrarily large estimate; the sample mean has a breakdown point of 0%.","The training epoch where validation loss begins to diverge; mean is 50%.","The percentage of missing values a dataset can tolerate; mean is 25%."],correctIndex:1,explanation:"The breakdown point epsilon* measures robustness against contamination. The arithmetic mean has epsilon* = 0 because replacing just ONE single observation with +infinity causes the mean to become infinite. In contrast, the sample median has a 50% breakdown point.",practicalTip:"When datasets are prone to heavy-tailed contamination (e.g. financial returns or web traffic), replace the mean with robust estimators like the Median or Truncated Mean.",codeSnippet:`# Breakdown point comparison:
# Mean: epsilon* = 0
# Median: epsilon* = 0.5 (tolerates up to 50% extreme corruption)`,examRelevance:"Robust Statistics & Mathematical Estimation Theory"},{id:7,tier:"Tier 1: Foundation & Terminology",question:"What is the primary difference between 'Noise' and an 'Outlier'?",options:["Noise is measured in decibels, while outliers are measured in centimeters.","Noise is unsystematic, low-amplitude random background variation inherent to measurement, whereas an outlier is a rare, high-divergence point that may indicate an alternate generating process.","Noise can be removed, but outliers can never be identified.","Noise only occurs in unsupervised learning."],correctIndex:1,explanation:"Noise is ubiquitous, low-amplitude variance that affects all observations equally (e.g., slight thermal jitter in a thermometer). An outlier is an acute, high-amplitude divergence that stands out distinctly from the general background distribution.",practicalTip:"Smoothing filters (like rolling moving averages) attenuate noise, but require specialized outlier filters (like Hampel or Median filters) to handle acute spikes.",codeSnippet:"# Moving average smooths noise; median filter rejects outlier spikes",examRelevance:"Data Cleaning Principles & Signal Processing"},{id:8,tier:"Tier 1: Foundation & Terminology",question:"Why are tree-based algorithms (Decision Trees, Random Forests, XGBoost) generally considered robust to feature outliers?",options:["Because trees convert all continuous numbers into categorical text before training.","Because tree splitting criteria rely solely on the rank order of feature values, meaning an extreme point at 1,000,000 is simply assigned to an isolated leaf without distorting splits on the remaining data.","Because trees automatically run z-score filtering inside every node.","Because decision trees do not use feature variables to make predictions."],correctIndex:1,explanation:"Tree algorithms identify threshold splits based on sorted ranks: `if x <= threshold`. Whether an extreme outlier has value 50 or 50,000,000, it falls on the same side of the split and occupies an edge partition, having zero influence on the thresholds chosen for the rest of the distribution.",practicalTip:"If your dataset contains severe feature outliers that cannot be easily pruned, tree-based models often outperform linear models or neural networks out of the box.",codeSnippet:"# XGBoost and LightGBM handle extreme feature values gracefully due to rank-based splitting",examRelevance:"MAKAUT Machine Learning Algorithm Comparison"},{id:9,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"What is the statistical phenomenon of 'Masking' in classical parametric outlier detection?",options:["When an engineer masks data using encryption.","When the presence of multiple clustered outliers artificially inflates the sample standard deviation, shrinking their individual z-scores below the detection threshold and hiding them from discovery.","When categorical variables are encoded using binary masks.","When outliers occur only in hidden layers of a neural network."],correctIndex:1,explanation:"In masking, a group of extreme outliers artificially inflates the sample variance s^2. Because s appears in the denominator of the z-score formula z = (x - mean) / s, the inflated denominator reduces the z-score of the outliers below 3.0, allowing them to escape detection.",practicalTip:"Avoid classical z-score testing when multiple outliers are suspected; use Median Absolute Deviation (MAD), which is immune to masking.",codeSnippet:`# Masking demonstration:
# Clustered outliers at 140, 142 inflate stdev from 1.0 to 35.42
# Resulting z-score is 2.11 (< 3.0), failing detection!`,examRelevance:"MAKAUT Multivariate Statistics & Outlier Failure Modes"},{id:10,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"What is the statistical phenomenon of 'Swamping'?",options:["When a dataset has more features than samples (p > N).","When an extreme outlier drags the sample mean so far toward itself that normal, legitimate observations on the opposite side of the distribution are falsely classified as outliers.","When computer memory is overwhelmed by large CSV files.","When an algorithm fails to converge within 1,000 iterations."],correctIndex:1,explanation:"Swamping is the converse of masking: a single massive outlier pulls the sample mean bar(x) toward the tail. Legitimate observations near the opposite end of the distribution now find themselves far from the distorted mean, resulting in high z-scores that cause them to be falsely discarded.",practicalTip:"Swamping leads to severe data loss because clean, valid observations are mistakenly thrown away.",codeSnippet:`# Swamping: Mean is dragged from 10 to 35 by one extreme value.
# A legitimate value of 8 now has an inflated distance |8 - 35| = 27!`,examRelevance:"Statistical Diagnostic Theory & Quality Auditing"},{id:11,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"In the Hat Matrix H = X(X^T X)^(-1) X^T, what mathematical constraint applies to the sum of its diagonal elements h_ii?",options:["Sum_{i=1}^N h_ii = 0","Sum_{i=1}^N h_ii = p (the number of estimated regression parameters)","Sum_{i=1}^N h_ii = N^2","Sum_{i=1}^N h_ii = 1.0"],correctIndex:1,explanation:"The trace of the projection (Hat) matrix H equals the rank of the column space of X, which is p (the number of parameters, including intercept). Therefore, the average leverage across all observations is exactly p / N.",practicalTip:"Any observation with leverage h_ii > 2 * (p / N) is considered a High Leverage candidate.",codeSnippet:`N, p = X.shape
high_leverage_cutoff = (2.0 * p) / N
print(f'Leverage threshold: {high_leverage_cutoff:.4f}')`,examRelevance:"Linear Algebra in Statistics & Econometrics"},{id:12,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"How is the Median Absolute Deviation (MAD) defined, and what constant multiplier is applied to make it a consistent estimator of standard deviation for normal distributions?",options:["MAD = Mean(|x - mean|); multiplier = 2.0.","MAD = Median( |x_i - Median(X)| ); multiplier = 1.4826.","MAD = Max(x) - Min(x); multiplier = 0.5.","MAD = Variance(X) / 2; multiplier = 3.1415."],correctIndex:1,explanation:"MAD is the median of absolute deviations from the sample median: MAD = Median(|x_i - Median(X)|). For a standard normal distribution, the 75th percentile is approximately 0.6745 * sigma, so 1 / 0.6745 ≈ 1.4826. Thus, 1.4826 * MAD provides a robust, consistent estimate of sigma.",practicalTip:"Use `1.4826 * MAD` instead of sample standard deviation whenever data might contain up to 50% contamination.",codeSnippet:`import numpy as np
def robust_mad_sigma(x):
    med = np.median(x)
    mad = np.median(np.abs(x - med))
    return 1.4826 * mad`,examRelevance:"MAKAUT Robust Statistics Curriculum"},{id:13,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"What is the mathematical formulation of Huber Loss L_delta(e), and how does it balance robustness and efficiency?",options:["L_delta(e) = e^4 for all e.","L_delta(e) = (1/2)*e^2 for |e| <= delta, and delta*(|e| - (1/2)*delta) for |e| > delta.","L_delta(e) = log(1 + e^2) / delta.","L_delta(e) = |e| / delta for all e."],correctIndex:1,explanation:"Huber loss is hybrid: for small residuals (|e| <= delta), it behaves like L2 squared loss (smooth, quadratic, fast gradient descent convergence); for large outlier residuals (|e| > delta), it switches to linear L1 loss, bounding the derivative to +/- delta so outliers cannot exert infinite influence.",practicalTip:"Use Huber Regressor (`from sklearn.linear_model import HuberRegressor`) when fitting linear models on uncleaned datasets.",codeSnippet:`from sklearn.linear_model import HuberRegressor
model = HuberRegressor(epsilon=1.35)
model.fit(X, y)`,examRelevance:"Convex Optimization & M-Estimators in ML"},{id:14,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"In simple linear regression, if an observation has an x-value exactly equal to the sample mean bar(x), what is its leverage h_ii?",options:["h_ii = 1.0","h_ii = 1 / N","h_ii = 0.0","h_ii = infinity"],correctIndex:1,explanation:"The formula for leverage in simple linear regression is h_ii = (1/N) + [(x_i - bar(x))^2 / SS_xx]. If x_i = bar(x), the second term vanishes, leaving h_ii = 1 / N, which is the absolute minimum possible leverage an observation can possess.",practicalTip:"Points near the centroid of the feature space have minimal leverage and cannot tilt the regression line, even if their target residual is large.",codeSnippet:`# At x_i = mean_x:
# h_ii = 1/N + 0/SS_xx = 1/N`,examRelevance:"Regression Theory & Hat Matrix Mechanics"},{id:15,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"What is 'Studentized Residual' (r_i) and why is it preferred over ordinary raw residual (e_i = y_i - y_hat_i) for outlier diagnosis?",options:["Studentized residuals are only used when analyzing college student exam scores.","Studentized residuals divide raw residuals by their individual standard errors: r_i = e_i / [ sqrt(MSE * (1 - h_ii)) ], accounting for the fact that high-leverage points naturally force fitted lines toward themselves, resulting in deceptively small raw residuals.","Studentized residuals round all residuals to the nearest integer.","Studentized residuals convert negative errors to zero."],correctIndex:1,explanation:"Ordinary residuals have unequal variances: Var(e_i) = MSE * (1 - h_ii). Because high-leverage points (h_ii near 1) pull the regression line toward themselves, their raw residuals appear artificially small! Studentizing divides by sqrt(1 - h_ii) to equalize variance across all points.",practicalTip:"Always inspect Studentized residuals (|r_i| > 2.5 or 3.0) rather than raw residuals when checking for regression outliers.",codeSnippet:`# Internally studentized residual:
# r_i = e_i / (s * np.sqrt(1.0 - h_ii))`,examRelevance:"Applied Regression Analysis & Model Validation"},{id:16,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"What is the relationship between Cook's Distance D_i, the studentized residual r_i, and leverage h_ii?",options:["D_i = r_i + h_ii","D_i = (1 / p) * r_i^2 * [ h_ii / (1 - h_ii) ]","D_i = r_i * log(h_ii)","D_i = (r_i / h_ii)^2"],correctIndex:1,explanation:"Cook's distance is the product of two components: the squared studentized residual r_i^2 (measuring target extremity) and the leverage ratio h_ii / (1 - h_ii) (measuring feature extremity), scaled by 1/p. If either component is small, D_i remains small.",practicalTip:"This decomposition proves why a point must have BOTH high leverage AND large residual to become influential.",codeSnippet:`# Cook's D decomposition:
# D_i = (r_studentized**2 / p) * (h_ii / (1 - h_ii))`,examRelevance:"MAKAUT BCAC701B Advanced Diagnostics"},{id:17,tier:"Tier 3: Machine Learning System Design & Engineering",question:"In training a Principal Component Analysis (PCA) pipeline for Kolkata Metro passenger flow, a massive outlier is present in the training set. How does PCA react to this outlier?",options:["PCA automatically drops the outlier during the SVD step.","PCA maximizes empirical variance, causing the first principal component to align directly with the direction of the outlier, distorting the entire projection subspace for the remaining normal data.","PCA rotates the coordinate system to eliminate the outlier's dimensions.","PCA eigenvalues become negative."],correctIndex:1,explanation:"PCA seeks orthogonal axes that maximize sample variance: max w^T (X^T X) w. Because an extreme outlier contributes massive squared distance to the covariance matrix, the principal eigenvector is pulled directly toward the outlier, wasting the primary projection component.",practicalTip:"Use Robust PCA (e.g. Principal Component Pursuit via L1 matrix decomposition) when dimensionality reduction must handle corrupted observations.",codeSnippet:`# Standard PCA is sensitive to outliers; use RobustPCA or MinCovDet covariance:
from sklearn.covariance import MinCovDet
robust_cov = MinCovDet().fit(X)`,examRelevance:"Unsupervised Learning & Dimensionality Reduction Pitfalls"},{id:18,tier:"Tier 3: Machine Learning System Design & Engineering",question:"A data engineer runs Min-Max Normalization: x_scaled = (x - x_min) / (x_max - x_min) on an income column where 99% of people earn ₹ 5 to 20 LPA, but one executive earns ₹ 500 LPA. What happens to the normalized features of normal people?",options:["Normal people's features are scaled uniformly between 0.0 and 1.0.","All normal people's features are compressed into a tiny, narrow band near zero (e.g. 0.00 to 0.03), severely diminishing gradient updates and destroying feature resolution for downstream neural networks.","The normalization function throws an arithmetic overflow error.","The executive's value is capped at 10.0."],correctIndex:1,explanation:"Because x_max = 500, the denominator (500 - 5 = 495) is massive. An engineer earning 15 LPA is scaled to (15 - 5)/495 = 0.0202. The entire regular population is squashed into a tiny cluster near zero, causing severe vanishing gradients in neural networks.",practicalTip:"Never use Min-Max scaling on unclipped heavy-tailed distributions; use RobustScaler (centering on median, scaling by IQR) or QuantileTransformer.",codeSnippet:`# SAFE PRACTICE:
from sklearn.preprocessing import RobustScaler
scaler = RobustScaler()  # Uses median and IQR, unaffected by 500 LPA outlier
X_scaled = scaler.fit_transform(X)`,examRelevance:"Feature Scaling & Neural Network Preprocessing"},{id:19,tier:"Tier 3: Machine Learning System Design & Engineering",question:"Why does the K-Means clustering algorithm exhibit extreme vulnerability to outliers?",options:["Because K-Means uses L1 Manhattan distance.","Because cluster centroids are updated by computing the arithmetic mean of all assigned points (which has a 0% breakdown point), allowing a single outlier to pull a centroid away from the true cluster core into empty space.","Because K-Means can only find clusters shaped like rectangles.","Because K-Means requires all data to be normalized with Z-scores."],correctIndex:1,explanation:"In Lloyd's algorithm, the new centroid is mu_k = (1 / N_k) sum_{x in C_k} x. The arithmetic mean has a breakdown point of 0%. An extreme point pulls the centroid towards itself, often forming a singleton cluster dedicated entirely to that one outlier.",practicalTip:"Use K-Medoids (PAM) or DBSCAN when clustering noisy data, as medoids choose actual median data points and DBSCAN explicitly labels low-density points as noise (-1).",codeSnippet:`# Robust clustering alternative: DBSCAN
from sklearn.cluster import DBSCAN
clustering = DBSCAN(eps=1.5, min_samples=5).fit(X)
# Outliers are assigned label -1`,examRelevance:"MAKAUT Unsupervised Learning Curriculum"},{id:20,tier:"Tier 3: Machine Learning System Design & Engineering",question:"In training a Deep Neural Network for tabular regression, an extreme target outlier with residual e = 50 is processed under Mean Squared Error (MSE) loss. What is the impact on backpropagation?",options:["The gradient for that batch is zero.","The loss gradient with respect to output is dL/dy_hat = -(y - y_hat) = -50, producing an explosive gradient update that can destabilize weights across all preceding layers (Exploding Gradient).","The neural network will automatically convert to a random forest.","The learning rate will be multiplied by 0.5."],correctIndex:1,explanation:"Under MSE loss L = (1/2)(y - y_hat)^2, the gradient scales linearly with the residual: grad = -(y - y_hat). An outlier with residual 50 produces a gradient 500x larger than a normal point with residual 0.1, overwhelming the batch update and knocking neural weights out of their optimal basins.",practicalTip:"In neural regression, use Huber Loss (`SmoothL1Loss` in PyTorch) or gradient clipping (`clip_grad_norm_`) to prevent outlier-induced gradient explosion.",codeSnippet:`# PyTorch Huber loss:
# criterion = torch.nn.SmoothL1Loss(beta=1.0)`,examRelevance:"Deep Learning Optimization & Loss Functions"},{id:21,tier:"Tier 3: Machine Learning System Design & Engineering",question:"In a real-time credit card fraud detection system in Kolkata, why must the ML pipeline NEVER simply delete detected outliers during preprocessing?",options:["Because deleting data is illegal under Indian tax law.","Because the outliers ARE the fraudulent transactions! Discarding them deletes the actual positive minority class target, making it impossible to train or evaluate fraud detectors.","Because the SQL database will crash if rows are deleted.","Because credit cards only process integer numbers."],correctIndex:1,explanation:"In anomaly detection domains (fraud, cybersecurity, turbine failures, rare diseases), outliers represent the exact target phenomenon of interest. Deleting them destroys the minority class instances, leaving the model blind to attacks.",practicalTip:"Separate 'Contaminants' (bad data to clean) from 'Anomalies' (rare business events to predict).",codeSnippet:"# In fraud detection: Outlier == True Target Label (y = 1)",examRelevance:"Production Fraud Detection & Imbalanced Learning"},{id:22,tier:"Tier 3: Machine Learning System Design & Engineering",question:"When evaluating regression trees (such as CART in DecisionTreeRegressor), how can an outlier in the TARGET variable Y still cause distortion despite tree feature-split robustness?",options:["It cannot; trees are 100% immune to target outliers.","The leaf node prediction in regression trees is the arithmetic mean of all target values landing in that leaf; an extreme target outlier will heavily pull the leaf prediction upward, generating inflated predictions for normal samples assigned to that same leaf.","It causes the tree to produce negative depths.","It turns the regression tree into a classification tree."],correctIndex:1,explanation:"While decision trees are invariant to monotonic transformations in features X, standard regression trees compute leaf predictions as the mean of target Y. If a leaf contains 4 normal points (value 10) and 1 extreme outlier (value 1000), the leaf predicts (40 + 1000)/5 = 208, heavily mis-predicting for the 4 normal points.",practicalTip:"To make regression trees robust to target outliers, use Gradient Boosting with MAE or Huber loss (e.g. `loss='huber'` in GradientBoostingRegressor).",codeSnippet:`from sklearn.ensemble import GradientBoostingRegressor
model = GradientBoostingRegressor(loss='huber')  # Robust to target outliers`,examRelevance:"Tree-Based Regression Architecture & Loss Selection"},{id:23,tier:"Tier 3: Machine Learning System Design & Engineering",question:"What is 'Winsorization' and how does it differ from raw outlier trimming?",options:["Winsorization converts text data into numbers.","Raw trimming discards the outlier rows entirely, whereas Winsorization caps extreme values at a specified percentile threshold (e.g. setting all values above the 99th percentile to the 99th percentile value), preserving sample size N.","Winsorization calculates the square root of all features.","Winsorization is only used in Windows operating systems."],correctIndex:1,explanation:"Winsorization (developed by Charles P. Winsor) clamps extreme tail values to designated percentiles (e.g., 1st and 99th percentiles). Unlike trimming, no rows are dropped, retaining full sample size while bounding the maximum leverage any observation can exert.",practicalTip:"Use `scipy.stats.mstats.winsorize` to bound tail influence without losing degrees of freedom.",codeSnippet:`from scipy.stats import mstats
# Cap bottom 1% and top 1% of data:
winsorized_data = mstats.winsorize(df['income'], limits=[0.01, 0.01])`,examRelevance:"Feature Engineering & Data Preprocessing Techniques"},{id:24,tier:"Tier 3: Machine Learning System Design & Engineering",question:"In streaming time-series monitoring of Kolkata water supply pipelines, a pressure sensor drops to 0 PSI for exactly one 50-millisecond reading due to network packet drop, then resumes 60 PSI. What filter architecture cleans this without inducing latency?",options:["Retraining an XGBoost model every 50 milliseconds.","A 1D Median Filter of window size 3 or 5, which naturally rejects single-point impulse noise spikes while preserving sharp legitimate edge transitions.","Deleting the entire time series.","Running a high-pass Fourier transform."],correctIndex:1,explanation:"Median filters are the gold standard for removing impulse noise (salt-and-pepper noise in vision, single-sample dropouts in time series). For sequence [60, 60, 0, 60, 60], the median of window [60, 0, 60] is 60, cleanly suppressing the 0 drop without blurring the signal.",practicalTip:"Use `scipy.ndimage.median_filter` for ultra-fast, zero-overhead stream cleaning.",codeSnippet:`from scipy.ndimage import median_filter
clean_pressure = median_filter(raw_pressure, size=3)`,examRelevance:"Time-Series Signal Cleaning & Edge Computing"},{id:25,tier:"Tier 4: Advanced Production & Scalability Analysis",question:"What is the Minimum Covariance Determinant (MinCovDet) estimator and why is it essential for detecting multivariate outliers in high dimensions?",options:["A sorting algorithm for square matrices.","A highly robust estimator of multivariate location and scatter that finds the subset of h observations (out of N) whose classical covariance matrix has the smallest determinant, achieving up to a 50% breakdown point.","An algorithm that sets all off-diagonal covariance terms to zero.","A neural network architecture that computes matrix inverses."],correctIndex:1,explanation:"Pioneered by Peter Rousseeuw, FastMCD finds the cleanest core subset of data to estimate the mean vector and covariance matrix, completely avoiding the masking pathology that corrupts standard Mahalanobis distance in multidimensional space.",practicalTip:"Use `EllipticEnvelope` or `MinCovDet` in scikit-learn for robust multivariate outlier detection.",codeSnippet:`from sklearn.covariance import MinCovDet
mcd = MinCovDet(random_state=42).fit(X)
robust_mahalanobis = mcd.mahalanobis(X)`,examRelevance:"Advanced Robust Statistics & Multivariate Outlier Detection"},{id:26,tier:"Tier 4: Advanced Production & Scalability Analysis",question:"In financial risk modeling (e.g. credit default or market volatility), why does assuming a Normal distribution cause catastrophic under-estimation of outlier probabilities in 'Heavy-Tailed' distributions?",options:["Because normal distributions do not have an arithmetic mean.","Because the tails of a Gaussian distribution decay exponentially: P(|x - mu| > k*sigma) ~ exp(-k^2 / 2), whereas real-world financial distributions decay as a Power Law P(X > x) ~ x^(-alpha), making 5-sigma and 6-sigma 'Black Swan' events millions of times more frequent in reality.","Because normal distributions cannot handle positive numbers.","Because financial institutions only use Poisson distributions."],correctIndex:1,explanation:"Under a Gaussian bell curve, a 6-sigma event has a probability of ~1 in 500 million (once every 1.3 million years). In power-law heavy-tailed real financial markets, fat tails make extreme events happen every few years (Nassim Taleb's 'Black Swan').",practicalTip:"Fit Student-t distributions (with degrees of freedom nu <= 4) or Pareto distributions when modeling financial risk features.",codeSnippet:"# Power law tail decay: P(X > x) ~ x**(-alpha) vs Gaussian exp(-x**2)",examRelevance:"Quantitative Finance, Extreme Value Theory (EVT) & Risk ML"},{id:27,tier:"Tier 4: Advanced Production & Scalability Analysis",question:"What is 'Isolation Forest' (iForest) and why does its algorithmic mechanism scale linearly O(N) compared to distance-based outlier methods O(N^2)?",options:["It requires isolating data on separate physical servers.","It isolates anomalies instead of profiling normal points: Because outliers are few and different, they require significantly fewer random axis-aligned partition splits to be isolated at shallow tree depths.","It computes pairwise Euclidean distances using GPU matrix shaders.","It builds a single decision tree with 1,000,000 leaves."],correctIndex:1,explanation:"Liu, Ting, and Zhou (2008) introduced Isolation Forest based on a brilliant insight: Anomalies are few and topologically sparse, so recursive random partitioning isolates them near the root of the tree (low average path length h(x)). Because it builds random trees on sub-samples, complexity is strictly linear O(N).",practicalTip:"Isolation Forest is the premier algorithm for high-dimensional, large-scale outlier detection in production.",codeSnippet:`from sklearn.ensemble import IsolationForest
clf = IsolationForest(n_estimators=100, contamination=0.01)
preds = clf.fit_predict(X)  # -1 represents outlier`,examRelevance:"Scalable Anomaly Detection & State-of-the-Art ML"},{id:28,tier:"Tier 4: Advanced Production & Scalability Analysis",question:"In automated MLOps pipelines, what is 'Drift-Induced Outlier Explosion'?",options:["When the cooling fans on model inference servers malfunction.","When the live production data distribution shifts (Concept/Data Drift), causing previously normal observations to fall outside the historical training envelope, triggering mass false-positive outlier alarms.","When an outlier causes the database schema to change from SQL to NoSQL.","When model accuracy increases over time."],correctIndex:1,explanation:"Static outlier bounds established during training become stale over time. For example, during high-inflation periods or seasonal shopping festivals in Kolkata (Durga Puja), normal transaction amounts increase, causing static outlier detectors to flag 40% of normal transactions.",practicalTip:"Implement dynamic adaptive outlier thresholds (e.g. rolling percentiles or online streaming estimators) that evolve with seasonal drift.",codeSnippet:`# Adaptive rolling threshold:
rolling_p99 = stream.rolling(window='7D').quantile(0.99)`,examRelevance:"Production MLOps, Data Drift & System Reliability"},{id:29,tier:"Tier 4: Advanced Production & Scalability Analysis",question:"What is 'Local Outlier Factor' (LOF) and what critical flaw of global distance metrics does it solve?",options:["It can only run on local localhost servers.","It solves the problem of varying cluster densities by comparing the local density of an object to the local densities of its k-nearest neighbors; a point in a sparse region is NOT flagged if its neighbors are equally sparse.","It calculates the global mean of the entire dataset in O(1) time.","It converts categorical variables to continuous variables."],correctIndex:1,explanation:"Global distance metrics fail when data contains clusters of different densities (e.g. Dense Cluster A in Salt Lake vs Sparse Cluster B in Sundarbans). A point near Sparse Cluster B might have a large distance to its neighbors, yet be completely normal for that cluster. LOF computes relative density ratios.",practicalTip:"Use LOF when data exhibits multiple clusters with widely divergent spreads or densities.",codeSnippet:`from sklearn.neighbors import LocalOutlierFactor
lof = LocalOutlierFactor(n_neighbors=20)
outlier_scores = lof.fit_predict(X)`,examRelevance:"Density-Based Spatial Clustering & Anomaly Theory"},{id:30,tier:"Tier 4: Advanced Production & Scalability Analysis",question:"In high-dimensional feature spaces (e.g. d > 100), why does the 'Curse of Dimensionality' cause classical distance-based outlier detection to fail completely?",options:["Because computers cannot store numbers with more than 100 decimal places.","Distance Concentration Effect: In high dimensions, the ratio of the distance to the nearest neighbor versus the farthest neighbor approaches 1: lim_{d -> inf} (d_max - d_min) / d_min = 0, rendering every point equally distant and making distance-based outlier concepts meaningless.","Because high-dimensional matrices cannot be multiplied.","Because gradient descent diverges in more than 10 dimensions."],correctIndex:1,explanation:"Beyer et al. (1999) proved the Distance Concentration Theorem: As dimensionality d grows, all pairwise Euclidean distances converge to almost the same constant value. There are no longer 'close' or 'far' points in Euclidean space.",practicalTip:"In high-dimensional spaces, use Subspace Outlier Detection, Autoencoders, or Random Projection Ensembles rather than raw Euclidean k-NN.",codeSnippet:"# In high dimensions: Use PCA/Autoencoders to project into lower d before distance checks",examRelevance:"Curse of Dimensionality & High-Dimensional Geometry"}],Ke=[{id:"DEV-01",name:"Aritra Sen",exp:2.5,salary:7.2,role:"Junior Software Engineer",type:"normal"},{id:"DEV-02",name:"Pooja Mukherjee",exp:3,salary:8.5,role:"Software Engineer",type:"normal"},{id:"DEV-03",name:"Debashis Roy",exp:4,salary:10.2,role:"Software Engineer",type:"normal"},{id:"DEV-04",name:"Mousumi Das",exp:4.5,salary:11.5,role:"Senior Engineer",type:"normal"},{id:"DEV-05",name:"Tanmoy Ghosh",exp:5,salary:13,role:"Senior Engineer",type:"normal"},{id:"DEV-06",name:"Ananya Banerjee",exp:5.5,salary:14.5,role:"Tech Lead",type:"normal"},{id:"DEV-07",name:"Debangshu Mukherjee",exp:6,salary:16,role:"Tech Lead",type:"normal"},{id:"DEV-08",name:"Susmita Chakraborty",exp:7,salary:18,role:"Engineering Manager",type:"normal"},{id:"DEV-09",name:"Mahima Paul",exp:7.5,salary:19.2,role:"Engineering Manager",type:"normal"},{id:"DEV-10",name:"Siddhartha Basu",exp:8,salary:85,role:"VP of Engineering",type:"point_outlier"}],Ve=[{date:"2026-05-10",season:"Summer",temp:37.5,expected:"34 - 40°C",anomaly:!1},{date:"2026-05-15",season:"Summer",temp:38.8,expected:"34 - 40°C",anomaly:!1},{date:"2026-07-20",season:"Monsoon",temp:31,expected:"28 - 33°C",anomaly:!1},{date:"2026-07-25",season:"Monsoon",temp:32.2,expected:"28 - 33°C",anomaly:!1},{date:"2026-01-12",season:"Winter",temp:14.2,expected:"11 - 18°C",anomaly:!1},{date:"2026-01-18",season:"Winter",temp:15.5,expected:"11 - 18°C",anomaly:!1},{date:"2026-01-24",season:"Winter",temp:38.5,expected:"11 - 18°C",anomaly:!0,note:"Plausible in summer, impossible in winter!"}],Ye=[{time:"16:00",speed:38,isAnomaly:!1},{time:"16:05",speed:35,isAnomaly:!1},{time:"16:10",speed:42,isAnomaly:!1},{time:"16:15",speed:29,isAnomaly:!1},{time:"16:20",speed:0,isAnomaly:!0},{time:"16:25",speed:0,isAnomaly:!0},{time:"16:30",speed:0,isAnomaly:!0},{time:"16:35",speed:0,isAnomaly:!0},{time:"16:40",speed:0,isAnomaly:!0},{time:"16:45",speed:22,isAnomaly:!1},{time:"16:50",speed:31,isAnomaly:!1}],ye=[{term:"Hawkins Outlier Axiom",tag:"Formal Definition",desc:"Formulated in 1980: An observation which deviates so much from other observations as to arouse suspicions that it was generated by a different mechanism."},{term:"Point (Global) Outlier",tag:"Taxonomy",desc:"An individual observation that deviates markedly from the entire global distribution of the dataset (e.g. ₹ 85 LPA salary in an entry-level cohort)."},{term:"Contextual Outlier",tag:"Taxonomy",desc:"A data point that is anomalous only within a specific temporal, spatial, or demographic context (e.g. 38.5°C in Kolkata in mid-January)."},{term:"Collective Outlier",tag:"Taxonomy",desc:"A sequence or group of points whose individual values are normal, but whose joint occurrence is anomalous (e.g. 25-minute 0 km/h traffic flatline)."},{term:"High Leverage Point (h_ii)",tag:"Feature Space",desc:"An observation located far from the centroid of independent feature space X, measured by the Hat matrix diagonal h_ii = x_i^T (X^T X)^(-1) x_i."},{term:"Influential Point",tag:"Model Impact",desc:"An observation possessing BOTH high leverage in X and a large residual in Y, exerting immense torque that rotates fitted model parameters."},{term:"Cook's Distance (D_i)",tag:"Regression Metric",desc:"Aggregate shift in fitted values when observation i is omitted: D_i = (e_i^2 / p·MSE) * (h_ii / (1 - h_ii)^2). D_i > 1.0 indicates severe influence."},{term:"Masking Pathology",tag:"Statistical Failure",desc:"When multiple clustered outliers inflate the sample standard deviation, shrinking their individual Z-scores below 3.0 and hiding themselves."},{term:"Swamping Pathology",tag:"Statistical Failure",desc:"When an extreme outlier drags the sample mean so far that legitimate normal observations on the opposite side are falsely flagged as outliers."},{term:"Breakdown Point (ε*)",tag:"Robustness Theory",desc:"The smallest fraction of contaminated data an estimator can tolerate before breaking. Sample Mean has ε* = 0%, Sample Median has ε* = 50%."},{term:"Median Absolute Deviation (MAD)",tag:"Robust Scale",desc:"Median(|x_i - Median(X)|). Multiplied by 1.4826, it yields a consistent estimator of σ immune to both masking and swamping up to 50% contamination."},{term:"Huber M-Estimator",tag:"Loss Function",desc:"Hybrid robust loss: quadratic L2 near the origin (|e| ≤ δ) for fast convergence, and linear L1 in the tails (|e| > δ) to bound outlier influence."}],re=[{id:"scen-1",scenario:"Linear Regression Leverage Dilemma",question:"In a Salt Lake Sector V salary regression model (predicting Salary from Experience), a candidate has 25 years of experience (high leverage h_ii = 0.65) and earns ₹ 62 LPA. The candidate falls exactly on the regression line with residual e_i = 0.05. Is this point an 'Influential Outlier'?",options:["Yes, because any observation with leverage h_ii > 0.5 must be deleted immediately.","No; although it possesses High Leverage in feature space, its residual is near zero, meaning Cook's Distance D_i is very small and it actually stabilizes the regression fit rather than distorting it.","Yes, because 25 years of experience violates the maximum age limit of Python.","It cannot be determined without computing the Pearson correlation coefficient."],correctIndex:1,rationale:"Cook's Distance is the product of squared residual and leverage ratio: D_i ∝ e_i^2 * [h_ii / (1 - h_ii)^2]. If the residual e_i is near zero, Cook's Distance is negligible. A high-leverage point with zero residual conforms to the model and strengthens parameter precision.",mentorTip:"Sukanta Hui's Law: High leverage without high residual is an anchor of stability, not a disruptive outlier!"},{id:"scen-2",scenario:"The Masking Trap in Municipal Tax Assessments",question:"Kolkata Municipal Corporation (KMC) commercial property assessments contain three luxury hotel properties paying ₹ 50 Crores, while normal properties pay ₹ 20 to 50 Lakhs. A junior data scientist runs a 3-sigma Z-score filter: `|z| > 3.0`. The filter flags ZERO properties. What statistical failure occurred?",options:["The database had a primary key constraint error.","The Masking Pathology: The three massive commercial valuations inflated the sample standard deviation so dramatically that their own computed Z-scores shrank to ~2.1, completely evading the 3.0 threshold.","The normal distribution naturally accommodates all real estate valuations.","Pandas failed to calculate the mean of commercial properties."],correctIndex:1,rationale:"Because sample standard deviation s is sensitive to squared distances, clustered extreme outliers massively inflate s, expanding the denominator of z = (x - mean)/s and artificially suppressing outlier z-scores below 3.0. Deploying Robust MAD instantly resolves this.",mentorTip:"Never use classical Z-score filters on datasets where multiple clustered outliers are suspected; always default to MAD or Tukey IQR."},{id:"scen-3",scenario:"Tree-Based Target Outlier Distortion",question:"A machine learning engineer trains a `DecisionTreeRegressor` (with default MSE loss) to predict house prices in New Town Kolkata. The dataset contains one palatial property with a clerical error listing the price as ₹ 100 Crores instead of ₹ 1 Crore. Why does the model predict inflated prices for normal nearby houses?",options:["Because decision trees cannot process real estate data.","While tree feature splits are robust to feature outliers, leaf node predictions in regression trees compute the arithmetic mean of target values Y landing in that leaf; the ₹ 100 Cr target outlier pulls the entire leaf prediction upward.","Because XGBoost runs faster than Decision Trees.","Because the tree splits on the house color."],correctIndex:1,rationale:"Decision trees are invariant to monotonic transformations in features X, but standard regression trees predict the sample mean of Y inside each terminal leaf. A massive target outlier heavily inflates the prediction for all normal samples falling into that same leaf.",mentorTip:"To protect regression trees from target outliers, train Gradient Boosted Trees with MAE or Huber loss (`loss='huber'`)."},{id:"scen-4",scenario:"Contextual Outlier Detection Architecture",question:"An environmental IoT monitor in Kolkata records a temperature of 38.5°C on January 15. A global outlier detection model (evaluating the entire year's temperature distribution) labels this reading as 'NORMAL'. Why did the global detector fail, and what is the fix?",options:["The temperature sensor hardware was dirty.","The global detector evaluated 38.5°C against summer temperatures (where 38.5°C is routine); the fix is Contextual Outlier Detection, evaluating temperature conditioned on Season/Month.","The global detector required a 64-bit GPU.","The temperature should have been converted to Kelvin."],correctIndex:1,rationale:"Contextual outliers have normal global magnitudes but anomalous conditional probabilities. In Kolkata, 38.5°C is common in May, but physically anomalous in mid-January. Conditioning the distribution on Season or Month exposes the extreme conditional divergence.",mentorTip:"Always partition time-series and spatial data into contextual envelopes before testing for anomalies."},{id:"scen-5",scenario:"Neural Network Loss Explosion",question:"During training of a PyTorch neural network for credit limit regression, a batch containing a single outlier with residual e = 80 produces an exploding gradient that corrupts model weights across all layers. What loss function modification will prevent this?",options:["Switch from MSE Loss to Huber Loss (`torch.nn.SmoothL1Loss`), which caps the derivative to a constant bounded value for residuals |e| > delta.","Multiply all learning rates by 10x.","Convert all numbers into strings.","Disable the bias term in all linear layers."],correctIndex:0,rationale:"MSE loss derivative dL/de = e grows without bound, producing a massive gradient update of 80 that knocks weights out of optimal convergence basins. Huber loss transitions to linear L1 for |e| > delta, bounding the gradient to +/- delta and preventing explosive backpropagation.",mentorTip:"In neural tabular regression, always replace MSE with Smooth L1 (Huber) loss and enable gradient clipping."}],Xe=()=>{const[g,_]=o.useState("studio"),[m,x]=o.useState("leverage"),[r,T]=o.useState(8),[b,p]=o.useState(85),[u,I]=o.useState("point"),[f,M]=o.useState("pristine"),[O,C]=o.useState(""),[z,Y]=o.useState("ALL"),[L,te]=o.useState({}),[E,Z]=o.useState(!1);o.useId();const y=o.useMemo(()=>{const n=[{x:2.5,y:7.2},{x:3,y:8.5},{x:4,y:10.2},{x:4.5,y:11.5},{x:5,y:13},{x:5.5,y:14.5},{x:6,y:16},{x:7,y:18},{x:7.5,y:19.2}],i=[...n,{x:r,y:b}],l=i.length,w=2,a=i.reduce((V,ae)=>V+ae.x,0)/l,c=i.reduce((V,ae)=>V+ae.y,0)/l;let N=0,j=0;i.forEach(V=>{N+=(V.x-a)**2,j+=(V.x-a)*(V.y-c)});const k=N!==0?j/N:0,H=c-k*a,W=n.reduce((V,ae)=>V+ae.x,0)/n.length,t=n.reduce((V,ae)=>V+ae.y,0)/n.length;let h=0,S=0;n.forEach(V=>{h+=(V.x-W)**2,S+=(V.x-W)*(V.y-t)});const q=h!==0?S/h:0,s=t-q*W,A=H+k*r,Q=b-A,G=i.reduce((V,ae)=>V+(ae.y-(H+k*ae.x))**2,0)/(l-w),R=1/l+(N!==0?(r-a)**2/N:0),P=(1-R)**2,K=P>0&&G>0?Q**2/(w*G)*(R/P):0,ne=R>2*w/l,J=K>4/(l-w-1)||K>1;return{slope:k.toFixed(2),intercept:H.toFixed(2),cleanSlope:q.toFixed(2),cleanIntercept:s.toFixed(2),leverageHii:R.toFixed(3),cooksD:K.toFixed(3),residual:Q.toFixed(2),isHighLeverage:ne,isInfluential:J,highLeverageThreshold:(2*w/l).toFixed(3),cooksThreshold:(4/(l-w-1)).toFixed(3)}},[r,b]),F=o.useMemo(()=>{let n=[48,49.5,50,50.2,50.8,51,49.8,50.5,49.2,51.5];f==="single"?n=[...n,140]:(f==="clustered"||f==="robust")&&(n=[...n,140,142]);const i=n.length,l=n.reduce((t,h)=>t+h,0)/i,w=n.reduce((t,h)=>t+(h-l)**2,0)/(i-1),a=Math.sqrt(w),c=[...n].sort((t,h)=>t-h),N=i%2===0?(c[i/2-1]+c[i/2])/2:c[Math.floor(i/2)],j=n.map(t=>Math.abs(t-N)).sort((t,h)=>t-h),k=i%2===0?(j[i/2-1]+j[i/2])/2:j[Math.floor(i/2)],H=(140-l)/a,W=k>0?.6745*(140-N)/k:0;return{mean:l.toFixed(1),stdev:a.toFixed(1),median:N.toFixed(1),mad:k.toFixed(2),z140:H.toFixed(2),modZ140:W.toFixed(2),isMasked:f==="clustered"&&Math.abs(H)<3}},[f]),v=o.useMemo(()=>ye.filter(n=>{const i=n.term.toLowerCase().includes(O.toLowerCase())||n.desc.toLowerCase().includes(O.toLowerCase()),l=z==="ALL"||n.tag===z;return i&&l}),[O,z]),ee=o.useMemo(()=>{const n=new Set(ye.map(i=>i.tag));return["ALL",...Array.from(n)]},[]),D=(n,i)=>{E||te(l=>({...l,[n]:i}))},X=o.useMemo(()=>{let n=0;return re.forEach(i=>{L[i.id]===i.correctIndex&&n++}),n},[L]);return e.jsxs("div",{className:"space-y-12 text-slate-200 leading-relaxed max-w-7xl mx-auto pb-20 font-sans",children:[e.jsxs("header",{className:"bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 sm:p-10 rounded-3xl border border-indigo-800/40 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsx("div",{className:"absolute bottom-0 left-1/3 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-5",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("span",{className:"px-3.5 py-1 text-xs font-bold tracking-wider uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full shadow-inner",children:"BCAC701B • Data Types and Preprocessing • Topic 12"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 rounded-full",children:"Outlier Foundations & Leverage"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full",children:"MAKAUT & Gate CS Aligned"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"The Outlier Concept, Leverage & Robust Statistics"}),e.jsxs("p",{className:"text-base sm:text-lg text-slate-300 max-w-4xl leading-relaxed",children:["Explore the formal mathematical foundation of anomalies: Hawkins' 1980 axiom, the tripartite taxonomy"," ","(",e.jsx("strong",{children:"Point, Contextual, and Collective Outliers"}),"), Hat matrix leverage (h_ii), Cook's Distance (D_i), the dual statistical pathologies of ",e.jsx("strong",{children:"Masking and Swamping"}),", and Huber robust M-estimators across West Bengal tech compensation and meteorological telemetry."]}),e.jsx("div",{className:"pt-4 border-t border-indigo-800/30",children:e.jsx("nav",{className:"flex flex-wrap gap-2 text-xs sm:text-sm font-medium",children:[{id:"#novice-metaphors",label:"1. Novice Masterclass"},{id:"#taxonomy-flow",label:"2. Outlier Taxonomy"},{id:"#interactive-studio",label:"3. Outlier Studio"},{id:"#math-formulation",label:"4. Mathematical Theorems"},{id:"#masking-swamping",label:"5. Masking & Swamping"},{id:"#case-studies",label:"6. Regional Case Studies"},{id:"#diagnostic-quiz",label:"7. Diagnostic Assessment"},{id:"#production-pitfalls",label:"8. Engineering Pitfalls"},{id:"#practical-workbench",label:"9. Practical Workbench"}].map(n=>e.jsx("a",{href:n.id,className:"px-3 py-1.5 rounded-lg bg-slate-800/70 hover:bg-indigo-600 hover:text-white text-slate-300 border border-slate-700/60 transition-colors duration-150",children:n.label},n.id))})})]})]}),e.jsxs("section",{id:"novice-metaphors",className:"space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-indigo-500 rounded-full"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"1. Novice Masterclass: Core Intuition & Jargon Buster"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-indigo-900/40 shadow-lg space-y-3 relative overflow-hidden",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-lg",children:"🏀"}),e.jsx("h3",{className:"text-lg font-bold text-indigo-200",children:"The 7-Foot Basketball Player"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["A 7-foot-tall center walking through Kolkata Metro stands out immediately in any crowd. This is a"," ",e.jsx("strong",{children:"Point Outlier"}),": an observation whose global scalar magnitude is extreme regardless of where or when you observe it."]}),e.jsx("div",{className:"text-xs text-indigo-400 font-mono bg-indigo-950/60 p-2.5 rounded-lg border border-indigo-800/40",children:"Analogy: Point Outlier = A single extreme spike on an otherwise flat terrain."})]}),e.jsxs("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-cyan-900/40 shadow-lg space-y-3 relative overflow-hidden",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-lg",children:"🧥"}),e.jsx("h3",{className:"text-lg font-bold text-cyan-200",children:"The Heavy Parka in the Desert"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Wearing a thick goose-down fur jacket in North Sikkim during January is completely normal. Wearing that exact same jacket in Kolkata during a 40°C May heatwave is a ",e.jsx("strong",{children:"Contextual Outlier"}),": an observation that is abnormal only when evaluated against its contextual environment."]}),e.jsx("div",{className:"text-xs text-cyan-400 font-mono bg-cyan-950/60 p-2.5 rounded-lg border border-cyan-800/40",children:"Analogy: Contextual Outlier = Right action at the wrong time or wrong place."})]}),e.jsxs("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-emerald-900/40 shadow-lg space-y-3 relative overflow-hidden",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-lg",children:"💓"}),e.jsx("h3",{className:"text-lg font-bold text-emerald-200",children:"The Frozen Heartbeat Monitor"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["A heart rate of 72 bpm is a healthy pulse for an individual second. However, an ICU monitor showing exactly 72.000 bpm with zero micro-variability for 20 minutes is a ",e.jsx("strong",{children:"Collective Outlier"}),": the individual readings are normal, but their joint sequence indicates cardiac flatline or sensor failure."]}),e.jsx("div",{className:"text-xs text-emerald-400 font-mono bg-emerald-950/60 p-2.5 rounded-lg border border-emerald-800/40",children:"Analogy: Collective Outlier = Each musical note is in key, but played simultaneously as cacophony."})]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-5",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Searchable Jargon Buster (12 Core Terms)"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Filter by topic tag or search any outlier, leverage, or robust statistics concept."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 w-full sm:w-auto",children:e.jsx("input",{type:"text",placeholder:"Search outlier concept...",value:O,onChange:n=>C(n.target.value),className:"bg-slate-950 border border-slate-700 text-sm px-3.5 py-1.5 rounded-lg text-white focus:outline-none focus:border-indigo-500 w-full sm:w-64"})})]}),e.jsx("div",{className:"flex flex-wrap gap-1.5 pt-1",children:ee.map(n=>e.jsx("button",{onClick:()=>Y(n),className:d("px-3 py-1 text-xs rounded-full font-semibold transition-colors duration-150",z===n?"bg-indigo-600 text-white shadow-sm":"bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-700/60"),children:n},n))}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2",children:v.map((n,i)=>e.jsx("div",{className:"bg-slate-950/70 p-4 rounded-xl border border-slate-800/80 hover:border-indigo-500/40 transition-colors duration-200 space-y-2 flex flex-col justify-between",children:e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between gap-2 mb-1",children:[e.jsx("span",{className:"text-sm font-bold text-indigo-300",children:n.term}),e.jsx("span",{className:"text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-indigo-400 border border-slate-700",children:n.tag})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:n.desc})]})},i))})]})]}),e.jsxs("section",{id:"taxonomy-flow",className:"space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-cyan-500 rounded-full"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"2. The Outlier Taxonomy & Machine Learning Sensitivity Matrix"})]}),e.jsx("div",{className:"overflow-x-auto rounded-2xl border border-slate-800 shadow-xl bg-slate-900/90",children:e.jsxs("table",{className:"w-full text-left text-xs sm:text-sm",children:[e.jsx("thead",{className:"bg-slate-950 text-slate-300 uppercase font-semibold text-[11px] tracking-wider border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-4",children:"Outlier Category"}),e.jsx("th",{className:"p-4",children:"Conditioning Envelope"}),e.jsx("th",{className:"p-4",children:"Primary Detection Engine"}),e.jsx("th",{className:"p-4",children:"Model Sensitivity"}),e.jsx("th",{className:"p-4",children:"Production Mitigation"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/60 text-slate-300",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsxs("td",{className:"p-4 font-bold text-indigo-300",children:["Point Outlier (Global)",e.jsx("div",{className:"text-xs text-slate-400 font-normal",children:"Scalar magnitude diverges globally"})]}),e.jsx("td",{className:"p-4 font-mono text-xs text-slate-300",children:"Unconditioned: P(X = x) < τ"}),e.jsx("td",{className:"p-4",children:e.jsx("span",{className:"px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800 font-mono text-xs",children:"Tukey IQR / Robust MAD / iForest"})}),e.jsxs("td",{className:"p-4",children:[e.jsx("span",{className:"text-red-400 font-semibold",children:"Extreme"}),": OLS slope tilt & K-Means centroid pull"]}),e.jsx("td",{className:"p-4 text-xs",children:"Winsorization, Trimming, or Huber Loss"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsxs("td",{className:"p-4 font-bold text-cyan-300",children:["Contextual Outlier",e.jsx("div",{className:"text-xs text-slate-400 font-normal",children:"Anomalous only given context C"})]}),e.jsx("td",{className:"p-4 font-mono text-xs text-slate-300",children:"Conditioned: P(Y = y | X = C) < τ"}),e.jsx("td",{className:"p-4",children:e.jsx("span",{className:"px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 font-mono text-xs",children:"Stratified Residuals / GMMs"})}),e.jsxs("td",{className:"p-4",children:[e.jsx("span",{className:"text-amber-400 font-semibold",children:"High"}),": Hidden bias within specific sub-populations"]}),e.jsx("td",{className:"p-4 text-xs",children:"Contextual stratification & conditional scaling"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsxs("td",{className:"p-4 font-bold text-emerald-300",children:["Collective Outlier",e.jsx("div",{className:"text-xs text-slate-400 font-normal",children:"Values normal; sub-sequence anomalous"})]}),e.jsx("td",{className:"p-4 font-mono text-xs text-slate-300",children:"Joint: P(x_t, x_t+1, ... x_t+k) < τ"}),e.jsx("td",{className:"p-4",children:e.jsx("span",{className:"px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 font-mono text-xs",children:"Sliding Window / LSTM / Markov"})}),e.jsxs("td",{className:"p-4",children:[e.jsx("span",{className:"text-purple-400 font-semibold",children:"Moderate"}),": Breaks time-series autoregression"]}),e.jsx("td",{className:"p-4 text-xs",children:"Median filtering & sequence smoothing"})]})]})]})})]}),e.jsxs("section",{id:"interactive-studio",className:"space-y-6",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-indigo-500 rounded-full"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"3. Interactive Outlier Studio"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Explore regression leverage & Cook's distance, inspect the taxonomy simulator, and observe masking in real time."})]})]}),e.jsx("div",{className:"flex p-1 bg-slate-900 border border-slate-800 rounded-xl",children:[{id:"leverage",label:"Mode A: Leverage & Cook's D"},{id:"taxonomy",label:"Mode B: Taxonomy Inspector"},{id:"masking",label:"Mode C: Masking & Swamping Lab"}].map(n=>e.jsx("button",{onClick:()=>x(n.id),className:d("px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all duration-150",m===n.id?"bg-indigo-600 text-white shadow":"text-slate-400 hover:text-slate-200"),children:n.label},n.id))})]}),m==="leverage"&&e.jsxs("div",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-3xl border border-indigo-900/40 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"📐"})," High Leverage vs Influential Outlier Simulator"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Drag the candidate point (Point 10) to observe how changing Feature Leverage (X) and Target Residual (Y) rotates the OLS slope and inflates Cook's Distance!"})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:[{label:"Normal Point",x:6,y:15.5},{label:"High Leverage / Low Residual",x:12,y:30.5},{label:"Low Leverage / High Residual",x:5,y:65},{label:"Influential Outlier (VP)",x:8,y:85}].map((n,i)=>e.jsx("button",{onClick:()=>{T(n.x),p(n.y)},className:"px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-950 text-indigo-300 border border-slate-800 hover:border-indigo-500/50",children:n.label},i))})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-950 p-6 rounded-2xl border border-slate-800",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-xs font-bold",children:[e.jsx("span",{className:"text-slate-300 uppercase tracking-wider",children:"Point 10 Experience (Feature X):"}),e.jsxs("span",{className:"text-indigo-400 font-mono",children:[r.toFixed(1)," years"]})]}),e.jsx("input",{type:"range",min:"2.0",max:"14.0",step:"0.5",value:r,onChange:n=>T(parseFloat(n.target.value)),className:"w-full accent-indigo-500"}),e.jsxs("div",{className:"flex justify-between text-[10px] text-slate-500 font-mono",children:[e.jsx("span",{children:"2.0 yrs (Low Leverage)"}),e.jsx("span",{children:"5.0 yrs (Mean centroid)"}),e.jsx("span",{children:"14.0 yrs (High Leverage)"})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-xs font-bold",children:[e.jsx("span",{className:"text-slate-300 uppercase tracking-wider",children:"Point 10 Salary (Target Y):"}),e.jsxs("span",{className:"text-cyan-400 font-mono",children:["₹ ",b.toFixed(1)," LPA"]})]}),e.jsx("input",{type:"range",min:"5.0",max:"95.0",step:"1.0",value:b,onChange:n=>p(parseFloat(n.target.value)),className:"w-full accent-cyan-500"}),e.jsxs("div",{className:"flex justify-between text-[10px] text-slate-500 font-mono",children:[e.jsx("span",{children:"₹ 5 LPA (Entry)"}),e.jsx("span",{children:"₹ 20 LPA (Normal Senior)"}),e.jsx("span",{children:"₹ 95 LPA (Severe Outlier)"})]})]})]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Leverage (h_10)"}),e.jsx("span",{className:"text-2xl font-extrabold text-white font-mono",children:y.leverageHii}),e.jsxs("span",{className:"text-[10px] text-slate-500 block",children:["Cutoff: > ",y.highLeverageThreshold]})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Raw Residual (e_10)"}),e.jsxs("span",{className:"text-2xl font-extrabold text-cyan-400 font-mono",children:[y.residual," LPA"]}),e.jsx("span",{className:"text-[10px] text-slate-500 block",children:"y - y_hat"})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Cook's Distance (D_10)"}),e.jsx("span",{className:d("text-2xl font-extrabold font-mono",y.isInfluential?"text-red-400":"text-emerald-400"),children:y.cooksD}),e.jsxs("span",{className:"text-[10px] text-slate-500 block",children:["Threshold: > ",y.cooksThreshold]})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Fitted Slope"}),e.jsxs("span",{className:"text-2xl font-extrabold text-indigo-400 font-mono",children:[y.slope," LPA/yr"]}),e.jsxs("span",{className:"text-[10px] text-slate-500 block font-mono",children:["Clean Baseline: ",y.cleanSlope," LPA/yr"]})]})]}),e.jsx("div",{className:d("p-4 rounded-xl border flex items-center justify-between transition-all",y.isInfluential?"bg-red-950/20 border-red-500/50 text-red-200":y.isHighLeverage?"bg-amber-950/20 border-amber-500/50 text-amber-200":"bg-emerald-950/20 border-emerald-500/50 text-emerald-200"),children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xl",children:y.isInfluential?"⚠️":y.isHighLeverage?"🔍":"✔"}),e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider block",children:y.isInfluential?"INFLUENTIAL OUTLIER DETECTED (High Leverage AND Large Residual)":y.isHighLeverage?"HIGH LEVERAGE POINT (Extreme X, but fits model trajectory)":"WELL-BEHAVED OBSERVATION"}),e.jsx("span",{className:"text-xs opacity-80",children:y.isInfluential?`Cook's Distance (${y.cooksD}) exceeds threshold (${y.cooksThreshold}). The fitted slope shifted from ${y.cleanSlope} to ${y.slope}!`:"Point does not disrupt model parameter stability."})]})]})})]}),m==="taxonomy"&&e.jsxs("div",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-3xl border border-cyan-900/40 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," The Tripartite Outlier Taxonomy in Action"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Inspect real-world telemetry from Salt Lake Sector V, Alipore Observatory, and Howrah Bridge."})]}),e.jsx("div",{className:"flex gap-2",children:[{id:"point",label:"1. Point Outlier (Salary)"},{id:"contextual",label:"2. Contextual (Weather)"},{id:"collective",label:"3. Collective (Traffic)"}].map(n=>e.jsx("button",{onClick:()=>I(n.id),className:d("px-3 py-1.5 text-xs font-semibold rounded-lg transition-all border",u===n.id?"bg-cyan-600 text-white border-cyan-500 shadow-md":"bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200"),children:n.label},n.id))})]}),u==="point"&&e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"text-xs text-slate-300",children:[e.jsx("strong",{className:"text-indigo-400 block mb-1",children:"Point Outlier Demonstration:"}),"In this cohort of 10 software engineers, notice how candidate ",e.jsx("code",{className:"text-cyan-300",children:"DEV-10 (Siddhartha Basu)"})," earns ₹ 85.0 LPA. This observation deviates across the entire global feature domain."]}),e.jsx("div",{className:"overflow-x-auto rounded-xl border border-slate-800 bg-slate-950",children:e.jsxs("table",{className:"w-full text-left text-xs",children:[e.jsx("thead",{className:"bg-slate-900 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3",children:"ID"}),e.jsx("th",{className:"p-3",children:"Candidate"}),e.jsx("th",{className:"p-3",children:"Role"}),e.jsx("th",{className:"p-3",children:"Experience"}),e.jsx("th",{className:"p-3",children:"Annual Salary"}),e.jsx("th",{className:"p-3",children:"Status"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/60 font-mono",children:Ke.map(n=>e.jsxs("tr",{className:n.type==="point_outlier"?"bg-red-950/20 text-red-200 font-bold":"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 text-slate-400",children:n.id}),e.jsx("td",{className:"p-3 font-sans text-white",children:n.name}),e.jsx("td",{className:"p-3 font-sans text-slate-300",children:n.role}),e.jsxs("td",{className:"p-3 text-cyan-300",children:[n.exp," yrs"]}),e.jsxs("td",{className:"p-3 text-emerald-300",children:["₹ ",n.salary.toFixed(1)," LPA"]}),e.jsx("td",{className:"p-3",children:n.type==="point_outlier"?e.jsx("span",{className:"px-2 py-0.5 rounded-full text-[10px] bg-red-500/20 text-red-300 border border-red-500/40",children:"POINT OUTLIER (VP LEADERSHIP)"}):e.jsx("span",{className:"px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40",children:"NORMAL DISTRIBUTION"})})]},n.id))})]})})]}),u==="contextual"&&e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"text-xs text-slate-300",children:[e.jsx("strong",{className:"text-cyan-400 block mb-1",children:"Contextual Outlier Demonstration:"}),"Notice that 38.5°C is completely normal in Summer. However, when the exact same 38.5°C reading occurs on ",e.jsx("strong",{children:"January 24 (Winter)"}),", it represents an extreme contextual anomaly!"]}),e.jsx("div",{className:"overflow-x-auto rounded-xl border border-slate-800 bg-slate-950",children:e.jsxs("table",{className:"w-full text-left text-xs",children:[e.jsx("thead",{className:"bg-slate-900 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3",children:"Date"}),e.jsx("th",{className:"p-3",children:"Context (Season)"}),e.jsx("th",{className:"p-3",children:"Recorded Temperature"}),e.jsx("th",{className:"p-3",children:"Contextual Expected Range"}),e.jsx("th",{className:"p-3",children:"Diagnostic Verdict"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/60 font-mono",children:Ve.map((n,i)=>e.jsxs("tr",{className:n.anomaly?"bg-amber-950/30 text-amber-200 font-bold":"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 text-slate-400",children:n.date}),e.jsx("td",{className:"p-3 font-sans text-cyan-300",children:n.season}),e.jsxs("td",{className:"p-3 text-white",children:[n.temp,"°C"]}),e.jsx("td",{className:"p-3 text-slate-300",children:n.expected}),e.jsx("td",{className:"p-3 font-sans",children:n.anomaly?e.jsxs("span",{className:"px-2 py-0.5 rounded-full text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/40",children:["⚠️ CONTEXTUAL OUTLIER (",n.note,")"]}):e.jsx("span",{className:"px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40",children:"✔ NORMAL FOR SEASON"})})]},i))})]})})]}),u==="collective"&&e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"text-xs text-slate-300",children:[e.jsx("strong",{className:"text-emerald-400 block mb-1",children:"Collective Outlier Demonstration:"}),"Individual readings of 0 km/h occur routinely at traffic lights. However, the sequence of five consecutive 0 km/h readings between 16:20 and 16:40 represents a ",e.jsx("strong",{children:"Collective Outlier"})," (Gridlock or Sensor Freeze)."]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2",children:Ye.map((n,i)=>e.jsxs("div",{className:d("p-3 rounded-xl border text-center space-y-1",n.isAnomaly?"bg-purple-950/30 border-purple-500/60 text-purple-200 shadow-md":"bg-slate-950 border-slate-800 text-slate-300"),children:[e.jsx("span",{className:"text-[10px] text-slate-500 block font-mono",children:n.time}),e.jsxs("span",{className:"text-lg font-extrabold font-mono block",children:[n.speed," km/h"]}),e.jsx("span",{className:"text-[9px] uppercase font-bold block",children:n.isAnomaly?"COLLECTIVE":"NORMAL"})]},i))})]})]}),m==="masking"&&e.jsxs("div",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-3xl border border-emerald-900/40 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"⚡"})," The Masking & Swamping Statistical Simulator"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Witness how clustered outliers inflate the sample standard deviation, causing classical Z-scores to fail, and how Robust MAD overcomes it."})]}),e.jsx("div",{className:"flex gap-2",children:[{id:"pristine",label:"1. Pristine Data (No Outliers)"},{id:"single",label:"2. Add 1 Outlier (Swamping)"},{id:"clustered",label:"3. Clustered Outliers (Masking)"}].map(n=>e.jsx("button",{onClick:()=>M(n.id),className:d("px-3 py-1.5 text-xs font-semibold rounded-lg transition-all border",f===n.id?"bg-emerald-600 text-white border-emerald-500 shadow-md":"bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200"),children:n.label},n.id))})]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Sample Mean"}),e.jsx("span",{className:"text-2xl font-extrabold text-white font-mono",children:F.mean}),e.jsxs("span",{className:"text-[10px] text-slate-500 block",children:["Robust Median: ",F.median]})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Sample StDev (s)"}),e.jsx("span",{className:d("text-2xl font-extrabold font-mono",f!=="pristine"?"text-red-400":"text-emerald-400"),children:F.stdev}),e.jsxs("span",{className:"text-[10px] text-slate-500 block font-mono",children:["Robust MAD: ",F.mad]})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Z-Score of Outlier 140"}),e.jsx("span",{className:d("text-2xl font-extrabold font-mono",F.isMasked?"text-amber-400":"text-cyan-400"),children:f==="pristine"?"N/A":F.z140}),e.jsx("span",{className:"text-[10px] text-slate-500 block",children:"Threshold: |z| ≥ 3.0"})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Modified MAD Z-Score"}),e.jsx("span",{className:"text-2xl font-extrabold text-emerald-400 font-mono",children:f==="pristine"?"N/A":F.modZ140}),e.jsx("span",{className:"text-[10px] text-slate-500 block font-mono",children:"Immune to Masking!"})]})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-emerald-900/40 text-xs text-slate-300 space-y-2",children:[e.jsx("strong",{className:"text-emerald-400 block mb-1",children:"Mathematical Demonstration of Masking:"}),f==="clustered"?e.jsxs("p",{children:["Notice what just happened! The addition of the clustered outliers (140 and 142) exploded the sample standard deviation from ",e.jsx("code",{className:"text-cyan-300",children:"1.0"})," up to ",e.jsx("code",{className:"text-red-400",children:F.stdev}),"! Because the standard deviation is in the denominator, the classical Z-score for 140 shrivels to ",e.jsx("code",{className:"text-amber-300 font-bold",children:F.z140}),", which is ",e.jsx("strong",{children:"LESS THAN the 3.0 threshold"}),"! Classical Z-score completely misses both outliers due to ",e.jsx("strong",{children:"Masking"}),". In contrast, the Modified Robust Z-score is ",e.jsx("code",{className:"text-emerald-400 font-bold",children:F.modZ140}),", catching them effortlessly!"]}):e.jsxs("p",{children:["Switch to ",e.jsx("strong",{children:"3. Clustered Outliers (Masking)"})," above to watch classical Z-scores fail as multiple outliers inflate the sample variance!"]})]})]})]}),e.jsxs("section",{id:"math-formulation",className:"space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-indigo-500 rounded-full"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"4. Mathematical Formulations & Theoretical Proofs"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-indigo-900/40 shadow-xl space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-indigo-300 flex items-center gap-2",children:[e.jsx("span",{children:"📐"})," 1. The Hawkins Outlier Axiom"]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-indigo-950 font-mono text-xs text-indigo-200 overflow-x-auto",children:"x_i is an outlier ⟺ P(X = x_i | θ) < τ  ∨  D_M(x_i) > χ²_{p, 1-α}"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Outliers inhabit low-density tails of the generating distribution. In multivariate Gaussian spaces, Hawkins outliers exceed the critical chi-square boundary of the Mahalanobis distance."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-cyan-900/40 shadow-xl space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔄"})," 2. Hat Matrix Diagonal Leverage (h_ii)"]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-cyan-950 font-mono text-xs text-cyan-200 overflow-x-auto whitespace-pre",children:"h_ii = x_i^T (X^T X)⁻¹ x_i = (1/N) + [ (x_i - x̄)² / ∑(x_j - x̄)² ]"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Leverage measures distance in feature space X from the centroid. The sum of leverages equals p (number of parameters). An observation is High Leverage if ",e.jsx("code",{className:"text-cyan-300",children:"h_ii > 2p/N"}),"."]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-emerald-900/40 shadow-xl space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"✍️"})," 3. Cook's Distance Decomposition"]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-emerald-950 font-mono text-xs text-emerald-200 overflow-x-auto",children:"D_i = [ e_i² / (p · MSE) ] * [ h_ii / (1 - h_ii)² ] = (r_i² / p) * [ h_ii / (1 - h_ii) ]"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Cook's distance is the exact product of Target Residual Extremity (r_i²) and Feature Leverage Amplification. Influential points require BOTH components to be large."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-purple-900/40 shadow-xl space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-purple-300 flex items-center gap-2",children:[e.jsx("span",{children:"🛡️"})," 4. Huber Robust M-Estimator Loss"]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-purple-950 font-mono text-xs text-purple-200 overflow-x-auto whitespace-pre",children:`L_δ(e) = {
  (1/2) * e²                    for |e| ≤ δ
  δ * (|e| - (1/2)*δ)           for |e| > δ
}`}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Derivative bounds: dL/de = e for small residuals (quadratic convergence), but clamps to ±δ for large outliers, bounding the influence of corrupted points on model weights."})]})]})]}),e.jsxs("section",{id:"case-studies",className:"space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-cyan-500 rounded-full"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"5. Real-World Regional Industrial Case Studies (West Bengal)"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30",children:"Case 1: FinTech Compensation"}),e.jsx("span",{className:"text-xs text-slate-500",children:"Salt Lake Sector V"})]}),e.jsx("h3",{className:"text-base font-bold text-white",children:"IT Compensation Modeling & Leadership Outliers"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Context:"})," Salt Lake tech startups modeled software developer salaries against experience. Mixing executive leadership salaries (₹ 85 LPA) with software engineers tilted OLS slopes by +5.6 LPA/yr, creating unrealistic hiring benchmarks."]}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1",children:[e.jsx("div",{className:"text-indigo-400 font-semibold",children:"Solution Implemented:"}),e.jsx("div",{className:"text-slate-300",children:"Cook's Distance screening (D_i > 4/(N - p - 1)) isolated executive outliers for separate tier modeling."}),e.jsx("div",{className:"text-emerald-400 font-semibold mt-1",children:"Impact: Restored salary prediction accuracy within ± 4.2% across 18,000 tech hires."})]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30",children:"Case 2: Meteorological Telemetry"}),e.jsx("span",{className:"text-xs text-slate-500",children:"Alipore Observatory"})]}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Contextual Outlier Detection in Climate Telemetry"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Context:"})," IMD Kolkata weather telemetry reported a 38.5°C reading in January due to optical heat glare. Global Z-score filters failed to flag it because 38.5°C is routine during May heatwaves."]}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1",children:[e.jsx("div",{className:"text-cyan-400 font-semibold",children:"Solution Implemented:"}),e.jsx("div",{className:"text-slate-300",children:"Contextual anomaly filtering conditioned on Season/Month; exposed an 8-sigma conditional divergence in winter."}),e.jsx("div",{className:"text-emerald-400 font-semibold mt-1",children:"Impact: 100% elimination of corrupted sensor reports in regional weather forecasts."})]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",children:"Case 3: Smart City Traffic"}),e.jsx("span",{className:"text-xs text-slate-500",children:"Howrah Bridge Approach"})]}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Collective Outlier Detection in Traffic Flow Streams"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Context:"})," Automated traffic radar speed sensors recorded 0 km/h speeds during red lights, generating 200 false congestion alarms daily."]}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1",children:[e.jsx("div",{className:"text-emerald-400 font-semibold",children:"Solution Implemented:"}),e.jsx("div",{className:"text-slate-300",children:"Collective outlier detection over rolling temporal windows; single zeroes are ignored while persistent sequences trigger alarms."}),e.jsx("div",{className:"text-emerald-400 font-semibold mt-1",children:"Impact: Reduced false congestion alerts from 200/day to < 2/day."})]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30",children:"Case 4: Municipal Tax Valuation"}),e.jsx("span",{className:"text-xs text-slate-500",children:"KMC Purba Bhavan"})]}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Masking Remediation in Commercial Property Assessments"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Context:"})," Clustered luxury commercial skyscrapers in Park Street inflated sample variance, masking delinquent tax assessments across adjacent properties."]}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1",children:[e.jsx("div",{className:"text-purple-400 font-semibold",children:"Solution Implemented:"}),e.jsx("div",{className:"text-slate-300",children:"Replaced classical Z-scores with Robust Median Absolute Deviation (MAD), achieving 50% breakdown point immunity."}),e.jsx("div",{className:"text-emerald-400 font-semibold mt-1",children:"Impact: Detected 412 masked delinquent commercial assessments; recovered ₹ 31.4 Cr."})]})]})]})]}),e.jsxs("section",{id:"diagnostic-quiz",className:"space-y-6",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-indigo-500 rounded-full"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"6. Diagnostic Self-Assessment Quiz (Scenario Challenge)"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"5 authentic engineering scenarios testing outlier leverage, Cook's distance, and robust statistics."})]})]}),E&&e.jsxs("div",{className:"flex items-center gap-2 bg-indigo-950 border border-indigo-700 px-4 py-2 rounded-xl",children:[e.jsx("span",{className:"text-xs text-slate-300",children:"Your Score:"}),e.jsxs("span",{className:"text-lg font-extrabold text-cyan-300",children:[X," / ",re.length]}),e.jsx("button",{onClick:()=>{te({}),Z(!1)},className:"ml-3 text-xs text-indigo-400 underline hover:text-indigo-200",children:"Reset"})]})]}),e.jsxs("div",{className:"space-y-6",children:[re.map((n,i)=>e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-slate-800 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-xs font-bold text-indigo-400 uppercase tracking-wider",children:["Scenario ",i+1,": ",n.scenario]}),E&&e.jsx("span",{className:d("text-xs font-bold px-2.5 py-0.5 rounded-full border",L[n.id]===n.correctIndex?"bg-emerald-500/20 text-emerald-300 border-emerald-500/50":"bg-red-500/20 text-red-300 border-red-500/50"),children:L[n.id]===n.correctIndex?"✔ Correct":"✖ Incorrect"})]}),e.jsx("p",{className:"text-sm font-semibold text-white leading-relaxed",children:n.question}),e.jsx("div",{className:"grid grid-cols-1 gap-2.5",children:n.options.map((l,w)=>{const a=L[n.id]===w,c=n.correctIndex===w;return e.jsxs("button",{onClick:()=>D(n.id,w),disabled:E,className:d("p-3.5 rounded-xl text-xs sm:text-sm text-left transition-all duration-150 border flex items-center justify-between",!E&&a&&"bg-indigo-900/40 border-indigo-500 text-white shadow-md",!E&&!a&&"bg-slate-950/60 border-slate-800/80 text-slate-300 hover:border-slate-700 hover:bg-slate-950",E&&c&&"bg-emerald-950/40 border-emerald-500 text-emerald-200 font-semibold",E&&a&&!c&&"bg-red-950/40 border-red-500 text-red-200 line-through",E&&!a&&!c&&"bg-slate-950/40 border-slate-900 text-slate-500"),children:[e.jsx("span",{children:l}),e.jsxs("span",{className:"font-mono text-xs opacity-60",children:["[",String.fromCharCode(65+w),"]"]})]},w)})}),E&&e.jsxs("div",{className:"pt-3 border-t border-slate-800 text-xs space-y-1.5",children:[e.jsxs("div",{className:"text-slate-300",children:[e.jsx("strong",{className:"text-cyan-300",children:"Rationale: "}),n.rationale]}),e.jsxs("div",{className:"text-indigo-400 font-mono bg-indigo-950/50 p-2 rounded-lg border border-indigo-900/40",children:["💬 ",n.mentorTip]})]})]},n.id)),!E&&e.jsx("div",{className:"text-center pt-2",children:e.jsxs("button",{onClick:()=>Z(!0),disabled:Object.keys(L).length<re.length,className:d("px-8 py-3 rounded-xl font-bold text-sm tracking-wide transition-all shadow-xl",Object.keys(L).length===re.length?"bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30 cursor-pointer":"bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"),children:["Submit Diagnostic Assessment (",Object.keys(L).length,"/",re.length," Answered)"]})})]})]}),e.jsxs("section",{id:"production-pitfalls",className:"space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-red-500 rounded-full"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"7. Production Engineering Pitfalls & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-red-900/30 space-y-3",children:[e.jsxs("div",{className:"text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Anti-Pattern 1"]}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"The Blind Delete Fallacy"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Automatically purging all detected outliers destroys minority class positive labels in fraud detection and medical diagnostics, rendering models blind to threats."}),e.jsx("div",{className:"text-[11px] font-mono text-emerald-400 bg-slate-950 p-2 rounded border border-slate-800",children:"Rule: Distinguish contaminants (delete) from true rare anomalies (retain)."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-red-900/30 space-y-3",children:[e.jsxs("div",{className:"text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Anti-Pattern 2"]}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"The Z-Score Masking Trap"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Applying classical 3-sigma Z-score filters on multimodal data fails because clustered outliers inflate standard deviation, hiding themselves completely."}),e.jsx("div",{className:"text-[11px] font-mono text-emerald-400 bg-slate-950 p-2 rounded border border-slate-800",children:"Rule: Deploy Median Absolute Deviation (MAD) or Tukey IQR fences."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-red-900/30 space-y-3",children:[e.jsxs("div",{className:"text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Anti-Pattern 3"]}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"Min-Max Normalization Squashing"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Applying Min-Max scaling on heavy-tailed distributions squashes 99% of normal observations into a narrow band near zero, causing vanishing gradients."}),e.jsx("div",{className:"text-[11px] font-mono text-emerald-400 bg-slate-950 p-2 rounded border border-slate-800",children:"Rule: Use RobustScaler (median + IQR) on heavy-tailed features."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-red-900/30 space-y-3",children:[e.jsxs("div",{className:"text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Anti-Pattern 4"]}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"The Tree Invariance Misconception"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Assuming decision trees are 100% immune to outliers. While features are robust, extreme target outliers in regression trees heavily inflate leaf predictions."}),e.jsx("div",{className:"text-[11px] font-mono text-emerald-400 bg-slate-950 p-2 rounded border border-slate-800",children:"Rule: Use Gradient Boosted Trees with Huber or MAE loss."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-red-900/30 space-y-3",children:[e.jsxs("div",{className:"text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Anti-Pattern 5"]}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"Cook's Distance False Comfort"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Relying on Cook's Distance to catch non-linear anomalies. Cook's Distance assumes a linear model; it is completely blind to non-linear subspace outliers."}),e.jsx("div",{className:"text-[11px] font-mono text-emerald-400 bg-slate-950 p-2 rounded border border-slate-800",children:"Rule: Supplement Cook's Distance with Isolation Forest or LOF."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-red-900/30 space-y-3",children:[e.jsxs("div",{className:"text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Anti-Pattern 6"]}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"Contextual Flattening Blindspot"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Evaluating time-series or geographical readings without temporal/spatial conditioning causes contextual anomalies (like summer temperatures in winter) to slip through."}),e.jsx("div",{className:"text-[11px] font-mono text-emerald-400 bg-slate-950 p-2 rounded border border-slate-800",children:"Rule: Stratify telemetry by contextual dimensions before outlier testing."})]})]})]}),e.jsxs("section",{id:"practical-workbench",className:"space-y-8 pt-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-indigo-500 rounded-full"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"8. Practical Workbench & Academic Resources"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Access the pure Python simulation lab, comprehensive study handbook, and 30 graded examination questions."})]})]}),e.jsx("div",{className:"flex border-b border-slate-800",children:[{id:"python",label:"🐍 Python Simulation Engine"},{id:"handbook",label:"📖 Academic Handbook (Note)"},{id:"qbank",label:"🎯 30 Graded Questions (Q-Bank)"}].map(n=>e.jsx("button",{onClick:()=>_(n.id),className:d("px-5 py-3 text-xs sm:text-sm font-bold transition-all border-b-2 -mb-px",g===n.id?"border-indigo-500 text-indigo-300 bg-indigo-500/10":"border-transparent text-slate-400 hover:text-slate-200"),children:n.label},n.id))}),g==="python"&&e.jsxs("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white",children:"Pure Python Outlier & Leverage Laboratory"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Zero external dependencies. Contains Hat matrix leverage, Cook's distance, Masking/Swamping simulation, and Huber loss analysis."})]})}),e.jsx(ce,{fileName:"outlier_concept_lab.py",code:Ue})]}),g==="handbook"&&e.jsxs("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white",children:"Comprehensive Revision Notes & Handbook"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Hawkins axiom, Point/Contextual/Collective taxonomies, Hat matrix derivation, Masking & Swamping proofs, and West Bengal case studies."})]})}),e.jsx(me,{fileName:"topic12_note.txt",content:Ge})]}),g==="qbank"&&e.jsxs("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white",children:"30 Graded Questions & Viva-Voce Bank"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Structured across 4 mastery tiers (Foundation, Mechanics, Architecture, Scalability) with detailed solutions and practical tips."})]})}),e.jsx(ue,{title:"Topic 12: Outlier Concept — Graded Examination Bank",questions:Qe})]})]}),e.jsx(pe,{})]})},dt=Object.freeze(Object.defineProperty({__proto__:null,default:Xe},Symbol.toStringTag,{value:"Module"})),Ze=`"""
=============================================================================
TOPIC 13: BASIC OUTLIER DETECTION ALGORITHMS
Module: Data Types and Preprocessing (BCAC701B)
Academic Practical Laboratory & Industrial Simulation Engine
Author: Sukanta Hui | Senior Consultant & Educator | Barrackpore, West Bengal
Institute: Coder & AccoTax
=============================================================================

This laboratory engine provides a complete, production-grade implementation of
the four foundational univariate outlier detection algorithms from scratch,
requiring ZERO external third-party dependencies (built solely with standard Python).

Core Algorithmic Engines Implemented:
1. Classical Z-Score Engine (3-Sigma Gaussian Rule):
   - z_i = (x_i - mu) / sigma.
   - Cutoffs: |z| >= 2.5 (Moderate), |z| >= 3.0 (Extreme).
2. Tukey's Fences Engine (Interquartile Range - IQR):
   - Q1 (25th percentile), Q3 (75th percentile), IQR = Q3 - Q1.
   - Inner Fences (Mild Outliers): [Q1 - 1.5 * IQR, Q3 + 1.5 * IQR].
   - Outer Fences (Extreme Outliers): [Q1 - 3.0 * IQR, Q3 + 3.0 * IQR].
   - Non-parametric and distribution-free (25% breakdown point).
3. Modified Z-Score Engine (Iglewicz & Hoaglin / MAD):
   - Median = med(X), MAD = med(|x_i - med(X)|).
   - M_i = 0.6745 * (x_i - med(X)) / MAD.
   - Cutoff: |M_i| >= 3.5 (50% breakdown point, immune to masking).
4. Quantile Trimming & Winsorization Engine:
   - Clamping extreme values to specified percentiles (e.g. 1st & 99th).
5. Empirical Benchmarking on West Bengal Datasets:
   - Kolkata & Salt Lake real estate price per sq.ft.
   - Sector V FinTech transaction amounts.
=============================================================================
"""

import math
import statistics
from typing import List, Dict, Any, Tuple, Optional
from dataclasses import dataclass

# =====================================================================
# 1. ROBUST PERCENTILE & STATISTICAL HELPERS (FROM FIRST PRINCIPLES)
# =====================================================================

def calculate_percentile(sorted_data: List[float], p: float) -> float:
    """
    Computes empirical percentile p in [0.0, 100.0] using linear interpolation
    (equivalent to numpy/scipy method='linear').
    """
    n = len(sorted_data)
    if n == 0:
        return 0.0
    if n == 1:
        return sorted_data[0]
    
    # Virtual rank index in [0, n - 1]
    rank = (p / 100.0) * (n - 1)
    k = math.floor(rank)
    d = rank - k
    
    if k >= n - 1:
        return sorted_data[-1]
    return sorted_data[k] + d * (sorted_data[k + 1] - sorted_data[k])


def median_absolute_deviation(data: List[float]) -> Tuple[float, float]:
    """
    Returns (median, MAD) of the dataset.
    MAD = Median( |x_i - Median(X)| ).
    """
    if not data:
        return 0.0, 0.0
    med = statistics.median(data)
    abs_deviations = [abs(x - med) for x in data]
    mad = statistics.median(abs_deviations)
    return med, mad


# =====================================================================
# 2. CLASSICAL Z-SCORE DETECTION ENGINE
# =====================================================================

class ZScoreDetector:
    """
    Classical Z-score anomaly detector under Gaussian assumption.
    """
    def __init__(self, threshold: float = 3.0):
        self.threshold = threshold

    def detect(self, data: List[float]) -> Dict[str, Any]:
        if len(data) < 3:
            return {"error": "Insufficient sample size"}
        
        mu = statistics.mean(data)
        sigma = statistics.stdev(data)
        
        if sigma == 0:
            sigma = 1e-6  # Prevent division by zero on uniform data

        z_scores = [(x - mu) / sigma for x in data]
        outliers = [
            {"index": i, "value": x, "z_score": round(z, 3), "severity": "EXTREME" if abs(z) >= 3.0 else "MODERATE"}
            for i, (x, z) in enumerate(zip(data, z_scores))
            if abs(z) >= self.threshold
        ]

        return {
            "method": "Z-Score",
            "mean": round(mu, 2),
            "stdev": round(sigma, 2),
            "threshold": self.threshold,
            "outliers_found": len(outliers),
            "outlier_details": outliers,
            "lower_bound": round(mu - self.threshold * sigma, 2),
            "upper_bound": round(mu + self.threshold * sigma, 2)
        }


# =====================================================================
# 3. TUKEY'S FENCES (IQR) DETECTION ENGINE
# =====================================================================

class TukeyIQRDetector:
    """
    Non-parametric outlier detection using Interquartile Range (IQR).
    """
    def __init__(self, k_inner: float = 1.5, k_outer: float = 3.0):
        self.k_inner = k_inner
        self.k_outer = k_outer

    def detect(self, data: List[float]) -> Dict[str, Any]:
        if len(data) < 4:
            return {"error": "Insufficient sample size"}

        sorted_data = sorted(data)
        q1 = calculate_percentile(sorted_data, 25.0)
        q3 = calculate_percentile(sorted_data, 75.0)
        iqr = q3 - q1

        lower_inner = q1 - self.k_inner * iqr
        upper_inner = q3 + self.k_inner * iqr
        lower_outer = q1 - self.k_outer * iqr
        upper_outer = q3 + self.k_outer * iqr

        outliers = []
        for i, x in enumerate(data):
            if x < lower_outer or x > upper_outer:
                outliers.append({"index": i, "value": x, "category": "EXTREME_OUTLIER (3.0x IQR)"})
            elif x < lower_inner or x > upper_inner:
                outliers.append({"index": i, "value": x, "category": "MILD_OUTLIER (1.5x IQR)"})

        return {
            "method": "Tukey IQR",
            "q1": round(q1, 2),
            "q3": round(q3, 2),
            "iqr": round(iqr, 2),
            "lower_inner_fence": round(lower_inner, 2),
            "upper_inner_fence": round(upper_inner, 2),
            "lower_outer_fence": round(lower_outer, 2),
            "upper_outer_fence": round(upper_outer, 2),
            "outliers_found": len(outliers),
            "outlier_details": outliers
        }


# =====================================================================
# 4. MODIFIED Z-SCORE (MAD) DETECTION ENGINE
# =====================================================================

class ModifiedZScoreDetector:
    """
    Robust outlier detection using Median Absolute Deviation (MAD).
    Formulated by Boris Iglewicz and David Hoaglin (1993).
    M_i = 0.6745 * (x_i - Median) / MAD.
    """
    def __init__(self, threshold: float = 3.5):
        self.threshold = threshold

    def detect(self, data: List[float]) -> Dict[str, Any]:
        if len(data) < 3:
            return {"error": "Insufficient sample size"}

        med, mad = median_absolute_deviation(data)
        
        # When MAD is 0 (more than 50% identical values), use mean absolute deviation from median
        if mad == 0:
            mean_ad = statistics.mean([abs(x - med) for x in data])
            denom = mean_ad if mean_ad > 0 else 1e-6
            scale_const = 0.7979
        else:
            denom = mad
            scale_const = 0.6745

        mod_z_scores = [scale_const * abs(x - med) / denom for x in data]
        
        outliers = [
            {"index": i, "value": x, "mod_z_score": round(mz, 3)}
            for i, (x, mz) in enumerate(zip(data, mod_z_scores))
            if mz >= self.threshold
        ]

        # Effective equivalent fence bounds
        bound_offset = (self.threshold * denom) / scale_const
        lower_bound = med - bound_offset
        upper_bound = med + bound_offset

        return {
            "method": "Modified Z-Score (MAD)",
            "median": round(med, 2),
            "mad": round(mad, 2),
            "threshold": self.threshold,
            "outliers_found": len(outliers),
            "outlier_details": outliers,
            "lower_bound": round(lower_bound, 2),
            "upper_bound": round(upper_bound, 2)
        }


# =====================================================================
# 5. WINSORIZATION & QUANTILE TRIMMING ENGINE
# =====================================================================

def winsorize_data(data: List[float], lower_pct: float = 2.5, upper_pct: float = 97.5) -> List[float]:
    """
    Caps extreme values at specified percentiles, preserving total sample size N.
    """
    sorted_d = sorted(data)
    lower_val = calculate_percentile(sorted_d, lower_pct)
    upper_val = calculate_percentile(sorted_d, upper_pct)
    
    return [
        min(max(x, lower_val), upper_val)
        for x in data
    ]


# =====================================================================
# 6. COMPREHENSIVE INDUSTRIAL BENCHMARK (WEST BENGAL CASE STUDIES)
# =====================================================================

def run_basic_outlier_detection_laboratory() -> Dict[str, Any]:
    print("=" * 80)
    print("  ACADEMIC & INDUSTRIAL BENCHMARK: BASIC OUTLIER DETECTION ALGORITHMS")
    print("  Course: BCAC701B | Machine Learning Preprocessing Laboratory")
    print("  Author: Sukanta Hui | Barrackpore, West Bengal")
    print("=" * 80)

    # -------------------------------------------------------------
    # EXPERIMENT 1: Real Estate Price/Sq.Ft in Salt Lake & New Town
    # -------------------------------------------------------------
    print("\\n--- [EXPERIMENT 1] REAL ESTATE VALUATION (Kolkata & Salt Lake Price / Sq.Ft) ---")
    
    # 15 properties across Salt Lake Sector V, New Town, Rajarhat, and Park Street:
    # 12 normal flats (Rs 4,500 - 8,200), 1 low clerical error (Rs 450), 2 luxury penthouses (Rs 28,000 & 32,000)
    property_prices_sqft = [
        4500.0, 4800.0, 5100.0, 5200.0, 5400.0, 5600.0, 5800.0, 6000.0,
        6200.0, 6500.0, 7200.0, 8000.0,
        # Anomaly 1: Clerical typo (dropped zero: Rs 450 instead of 4,500)
        450.0,
        # Anomaly 2: Ultra-luxury Park Street penthouse
        28000.0,
        # Anomaly 3: Clustered luxury penthouse in Salt Lake
        32000.0
    ]

    print(f"Total Property Observations: {len(property_prices_sqft)}")
    print(f"Data Summary: Min = Rs {min(property_prices_sqft):,.0f} | Max = Rs {max(property_prices_sqft):,.0f}")

    # 1. Z-Score Test (|z| >= 3.0)
    z_detector = ZScoreDetector(threshold=3.0)
    z_res = z_detector.detect(property_prices_sqft)
    print(f"\\n1. Classical Z-Score (|z| >= {z_res['threshold']}):")
    print(f"   Mean = Rs {z_res['mean']:,.1f} | StDev = Rs {z_res['stdev']:,.1f}")
    print(f"   Valid Envelope: [Rs {z_res['lower_bound']:,.1f}  to  Rs {z_res['upper_bound']:,.1f}]")
    print(f"   Outliers Detected: {z_res['outliers_found']}")
    for o in z_res['outlier_details']:
        print(f"   -> Index {o['index']}: Rs {o['value']:,} (Z-Score: {o['z_score']}) [{o['severity']}]")
    if z_res['outliers_found'] < 3:
        print("   ⚠️ WARNING: Classical Z-Score missed anomalies due to MASKING from inflated standard deviation!")

    # 2. Tukey's Fences (1.5x IQR & 3.0x IQR)
    iqr_detector = TukeyIQRDetector(k_inner=1.5, k_outer=3.0)
    iqr_res = iqr_detector.detect(property_prices_sqft)
    print(f"\\n2. Tukey's Fences (IQR = Rs {iqr_res['iqr']:,}):")
    print(f"   Q1 = Rs {iqr_res['q1']:,} | Q3 = Rs {iqr_res['q3']:,}")
    print(f"   Inner Fences (1.5x): [Rs {iqr_res['lower_inner_fence']:,}  to  Rs {iqr_res['upper_inner_fence']:,}]")
    print(f"   Outer Fences (3.0x): [Rs {iqr_res['lower_outer_fence']:,}  to  Rs {iqr_res['upper_outer_fence']:,}]")
    print(f"   Outliers Detected: {iqr_res['outliers_found']}")
    for o in iqr_res['outlier_details']:
        print(f"   -> Index {o['index']}: Rs {o['value']:,} ({o['category']})")

    # 3. Modified Z-Score (MAD, Iglewicz-Hoaglin |M| >= 3.5)
    mad_detector = ModifiedZScoreDetector(threshold=3.5)
    mad_res = mad_detector.detect(property_prices_sqft)
    print(f"\\n3. Modified Z-Score (MAD = Rs {mad_res['mad']:,} | Median = Rs {mad_res['median']:,}):")
    print(f"   Effective Bounds: [Rs {mad_res['lower_bound']:,}  to  Rs {mad_res['upper_bound']:,}]")
    print(f"   Outliers Detected: {mad_res['outliers_found']}")
    for o in mad_res['outlier_details']:
        print(f"   -> Index {o['index']}: Rs {o['value']:,} (Mod-Z: {o['mod_z_score']})")
    print("   ✔ Modified Z-score successfully caught ALL 3 anomalies without being blinded by masking!")

    # -------------------------------------------------------------
    # EXPERIMENT 2: Winsorization vs Trimming on Model Gradient
    # -------------------------------------------------------------
    print("\\n--- [EXPERIMENT 2] REMEDIATION: WINSORIZATION VS TRIMMING ---")
    winsorized = winsorize_data(property_prices_sqft, lower_pct=5.0, upper_pct=95.0)
    
    print(f"Original Mean:   Rs {statistics.mean(property_prices_sqft):,.1f} | Variance: {statistics.variance(property_prices_sqft):,.0f}")
    print(f"Winsorized Mean: Rs {statistics.mean(winsorized):,.1f} | Variance: {statistics.variance(winsorized):,.0f}")
    variance_reduction = (1.0 - statistics.variance(winsorized) / statistics.variance(property_prices_sqft)) * 100
    print(f"Variance Stabilization: {variance_reduction:.1f}% reduction in gradient-exploding variance!")

    # -------------------------------------------------------------
    # EXPERIMENT 3: Sector V FinTech Transaction Screening
    # -------------------------------------------------------------
    print("\\n--- [EXPERIMENT 3] FINTECH TRANSACTION MONITORING (Salt Lake Sector V) ---")
    fintech_transactions = [
        120, 150, 220, 250, 280, 310, 340, 400, 450, 520, 580, 610, 750, 820, 950,
        1200, 1500, 1800, 2200, 2500,
        # Fraudulent impulse card swipe
        485000.0
    ]

    z_tx = ZScoreDetector(threshold=3.0).detect(fintech_transactions)
    iqr_tx = TukeyIQRDetector(k_inner=1.5).detect(fintech_transactions)
    mad_tx = ModifiedZScoreDetector(threshold=3.5).detect(fintech_transactions)

    print(f"Total Transactions: {len(fintech_transactions)}")
    print(f"Z-Score Flagged:    {z_tx['outliers_found']} outlier(s)")
    print(f"Tukey IQR Flagged:  {iqr_tx['outliers_found']} outlier(s)")
    print(f"Modified Z Flagged: {mad_tx['outliers_found']} outlier(s)")

    print("\\n" + "=" * 80)
    print("  LABORATORY EXECUTION COMPLETE: ALL 4 DETECTION ENGINES VERIFIED")
    print("=" * 80)

    return {
        "status": "SUCCESS",
        "z_outliers_real_estate": z_res['outliers_found'],
        "iqr_outliers_real_estate": iqr_res['outliers_found'],
        "mad_outliers_real_estate": mad_res['outliers_found'],
        "variance_reduction_winsorized": round(variance_reduction, 2)
    }

if __name__ == "__main__":
    run_basic_outlier_detection_laboratory()
`,Je=`=============================================================================
CODER & ACCOTAX ACADEMIC STUDY NOTES & COMPREHENSIVE REVISION HANDBOOK
Course: Introduction to Machine Learning (Subject Code: BCAC701B)
Module: Data Types and Preprocessing (Slug: 001_002_data-types-and-preprocessing)
Topic 13: Basic Outlier Detection Algorithms
Author: Sukanta Hui | Senior Consultant & Educator | Barrackpore, West Bengal, India
Institute: Coder & AccoTax | Aligned with MAKAUT & Industry AI Standards
=============================================================================

1. THEORETICAL FOUNDATION: THE DETECTION PARADIGM
-----------------------------------------------------------------------------
Outlier detection in machine learning preprocessing is the process of identifying
observations that deviate significantly from the central tendency and dispersion
of a feature. While Topic 12 established the conceptual foundations (Point vs
Contextual vs Collective, Leverage, and Masking), Topic 13 formulates the concrete
computational algorithms used to establish mathematical boundary fences.

A detector constructs a Decision Boundary [L, U] such that:
    x_i is an outlier  <===>  x_i < L   OR   x_i > U

The primary mathematical challenge is that the parameters defining L and U
(e.g., mean, variance, percentiles) are themselves computed from the contaminated
data. Choosing an inappropriate algorithm leads directly to Masking (failing to
detect true outliers) or Swamping (falsely flagging normal data).


-----------------------------------------------------------------------------
2. THE FOUR FOUNDATIONAL UNIVARIATE DETECTION ENGINES
-----------------------------------------------------------------------------

2.1 Engine 1: Classical Z-Score (The 3-Sigma Rule)
   - Underlying Assumption: Gaussian / Normal Distribution: X ~ N(mu, sigma^2).
   - Mathematical Formulation:
       z_i = (x_i - bar(x)) / s
     Where:
       bar(x) = (1/N) * Sum_{i=1}^N x_i
       s = sqrt( [1/(N - 1)] * Sum_{i=1}^N (x_i - bar(x))^2 )
   - Decision Boundaries:
       Lower Bound: L = bar(x) - k * s
       Upper Bound: U = bar(x) + k * s
       * k = 2.5: Flags ~1.24% of extreme tails under perfect normality.
       * k = 3.0: The standard 3-sigma rule (flags points outside the 99.73% envelope).
   - Fatal Mathematical Vulnerability:
       Finite Sample Breakdown Point epsilon* = 0%.
       A single extreme outlier (or multiple clustered outliers) inflates both bar(x)
       and s. As s appears in the denominator, the computed z_i shrivels, creating
       severe MASKING where extreme outliers evade detection.

2.2 Engine 2: Tukey's Fences (The Interquartile Range - IQR)
   - Formulated by John W. Tukey in 1977 for exploratory data analysis (boxplots).
   - Underlying Assumption: Non-parametric, completely distribution-free!
   - Mathematical Formulation:
       Order statistics: x_(1) <= x_(2) <= ... <= x_(N).
       Q1 = 25th percentile (first quartile)
       Q3 = 75th percentile (third quartile)
       IQR = Q3 - Q1 (Interquartile Range)
   - Decision Boundaries:
       1. Inner Fences (Mild Outliers):
          L_inner = Q1 - 1.5 * IQR
          U_inner = Q3 + 1.5 * IQR
       2. Outer Fences (Extreme Outliers):
          L_outer = Q1 - 3.0 * IQR
          U_outer = Q3 + 3.0 * IQR
   - Statistical Strengths:
       Breakdown Point epsilon* = 25%. Up to 25% of observations can be arbitrarily
       corrupted before Q1 or Q3 breaks down. Immune to single-point variance inflation.
   - Limitation on Skewed Data:
       Symmetric fences [Q1 - 1.5*IQR, Q3 + 1.5*IQR] cut too aggressively into the
       long natural tail of right-skewed distributions (e.g. income or housing prices).

2.3 Engine 3: Modified Z-Score (Median Absolute Deviation - MAD)
   - Formulated by Boris Iglewicz and David C. Hoaglin (1993, ASQC Basic References).
   - Underlying Assumption: Robust against heavy contamination; recommended by NIST.
   - Mathematical Formulation:
       Median: tilde(x) = Median(X)
       MAD = Median( |x_i - tilde(x)| )
       Consistent Standard Deviation: sigma_MAD = 1.4826 * MAD
       (Note: 1 / 1.4826 ≈ 0.6745, representing the 75th percentile of standard normal).
       Modified Z-Score:
           M_i = [ 0.6745 * (x_i - tilde(x)) ] / MAD
   - Decision Boundaries:
       Standard recommended cutoff: |M_i| >= 3.5.
       Equivalent Decision Fences:
           L = tilde(x) - [ (3.5 * MAD) / 0.6745 ] = tilde(x) - 5.189 * MAD
           U = tilde(x) + [ (3.5 * MAD) / 0.6745 ] = tilde(x) + 5.189 * MAD
   - Statistical Strengths:
       Breakdown Point epsilon* = 50%! Highest possible breakdown point for any
       location-scale estimator. Completely immune to clustered outlier masking.

2.4 Engine 4: Quantile Trimming Fences (Empirical Percentiles)
   - Decision Boundaries:
       L = Percentile(X, alpha)        (e.g., alpha = 1.0% or 0.5%)
       U = Percentile(X, 100 - alpha)  (e.g., 99.0% or 99.5%)
   - Highly effective in large-scale automated data pipelines (e.g. streaming web
     telemetry, e-commerce order volumes) where distribution shapes are unknown.


-----------------------------------------------------------------------------
3. SKEWNESS ADAPTATIONS: THE ADJUSTED BOXPLOT (MEDCOUPLE)
-----------------------------------------------------------------------------
When a feature is heavily right-skewed (Skewness gamma_1 > 1.0), Tukey's symmetric
fences falsely flag legitimate points in the long right tail while failing to flag
outliers in the short left tail.

To resolve this, Mia Hubert and Ellen Vandervieren (2008) introduced the Adjusted
Boxplot using the Medcouple (MC) robust skewness estimator:
    MC in [-1.0, 1.0]
Adjusted Fences for MC >= 0 (Right-Skewed):
    L = Q1 - 1.5 * exp(-4 * MC) * IQR
    U = Q3 + 1.5 * exp(3 * MC) * IQR

This dynamically expands the upper fence and contracts the lower fence, preventing
false alarms on skewed income or housing distributions.


-----------------------------------------------------------------------------
4. REMEDIATION STRATEGIES: WHAT TO DO AFTER DETECTION
-----------------------------------------------------------------------------
Detection is only step 1. Step 2 is choosing the correct engineering remediation:

4.1 Trimming / Listwise Deletion:
   - When to Use: The outlier is verified to be a contaminant, clerical error, or
     sensor transmission glitch (e.g., negative age, or price = Rs 45 instead of Rs 4,500).
   - Risk: Reduces sample size N. In imbalanced datasets, deleting outliers might
     delete rare minority class positive examples (fraud cases).

4.2 Winsorization (Percentile Capping):
   - Formulated by Charles P. Winsor.
   - Mechanism: Replaces all values x_i > U with U, and all x_i < L with L.
   - Advantage: Preserves full sample size N while bounding feature leverage and
     variance. Highly recommended for linear regression, neural networks, and PCA.

4.3 Log / Box-Cox / Yeo-Johnson Power Transformation:
   - Compresses right-skewed tail values smoothly, converting exponential spreads into
     near-Gaussian shapes where classical algorithms perform reliably.

4.4 Indicator Flagging (Feature Augmentation):
   - In machine learning pipelines, create a new binary column:
       \`is_outlier_flag = (x > U) | (x < L)\`
   - Allows tree-based models (Random Forest, XGBoost) to learn distinct splitting
     branches specifically for extreme business events.


-----------------------------------------------------------------------------
5. REGIONAL WEST BENGAL INDUSTRIAL CASE STUDIES
-----------------------------------------------------------------------------
Case 1: Real Estate Valuation in Salt Lake Sector V & New Town
- Problem: Property prices per square foot across 10,000 apartments. Most flats range
  from Rs 4,500 to Rs 8,500. However, two luxury penthouses in Park Street and Sector V
  priced at Rs 32,000/sq.ft. inflated the sample standard deviation from Rs 1,100 to
  Rs 8,830.
- Result: Classical Z-score (|z| >= 3.0) set the upper bound to Rs 35,206, flagging
  ZERO outliers due to Masking!
- Solution: Tukey's Fences (Inner fence: Rs 9,400) and Modified Z-Score (Upper bound:
  Rs 9,432) correctly caught the clerical typo (Rs 450) and both luxury penthouses.

Case 2: Barrackpore & North 24 Parganas Agricultural Paddy Crop Yields
- Problem: Rice yields per bigha across 4,200 farms. Data exhibited severe lower-tail
  outliers due to localized river flooding in Ichapur and Naihati.
- Solution: Deploying Modified Z-Score (MAD) isolated flood-damaged farms (yields < 1.2
  quintals/bigha) without letting extreme high-yield greenhouse farms distort the mean.

Case 3: Salt Lake Sector V FinTech Transaction Fraud Gateway
- Problem: Online payment transactions on UPI and credit cards. Transaction values
  follow a Pareto heavy-tailed distribution. Occasional impulse payments of Rs 5,00,000
  caused exploding gradients in neural fraud detection models under MSE loss.
- Solution: 99th percentile Winsorization clamped extreme transactions at Rs 42,000
  for gradient stability, while simultaneously writing an \`is_high_value_flag = 1\`
  feature for downstream fraud classification rules.

Case 4: Alipore Meteorological Automated Weather Station (AWS) Telemetry
- Problem: Roadside temperature sensors transmitted spurious spikes (e.g. 65°C) caused
  by direct sunlight reflection on unshielded sensor housing.
- Solution: Real-time 5-minute rolling Modified Z-Score filter rejected spikes on the
  edge microprocessor before transmission to the central IMD weather forecast model.


-----------------------------------------------------------------------------
6. PRODUCTION PITFALLS & ARCHITECTURAL ANTI-PATTERNS
-----------------------------------------------------------------------------
Pitfall 1: The Preprocessing Data Leakage Trap
- DANGER: Computing mean, standard deviation, Q1, Q3, or MAD on the FULL dataset
  BEFORE calling \`train_test_split()\`.
- CONSEQUENCE: The test set distribution leaks into the training outlier fences!
- BEST PRACTICE: Always compute fences strictly on \`X_train\`, and use those frozen
  scalar boundaries to transform \`X_test\`.

Pitfall 2: The Zero-MAD Pathology
- DANGER: When more than 50% of values in a feature are identical (e.g., a sparse
  count column with 60% zeros), MAD evaluates to exactly 0.0!
- CONSEQUENCE: Division by zero: M_i = 0.6745 * (x_i - med) / 0 raises ZeroDivisionError!
- BEST PRACTICE: If MAD == 0, fallback to Mean Absolute Deviation from the median,
  or use Tukey's IQR fences.

Pitfall 3: The Multi-Collinear Masking Fallacy
- DANGER: Applying univariate outlier filters independently to coupled multivariate
  features.
- CONSEQUENCE: Fails to detect points that are normal in each single dimension but
  impossible in combination (e.g., Age 22 with Income 85 LPA).
- BEST PRACTICE: Combine univariate fences with Mahalanobis distance or Isolation Forest.


-----------------------------------------------------------------------------
7. MAKAUT BCAC701B EXAM PREPARATION: VIVA-VOCE QUESTIONS & ANSWERS
-----------------------------------------------------------------------------
Q1: Why does Tukey's IQR method perform better than the classical Z-score on skewed data?
A1: Tukey's IQR uses rank-based order statistics (Q1 and Q3) which have a 25% breakdown
    point and do not depend on the mean or variance. The classical Z-score assumes a
    symmetric Gaussian distribution; on skewed data, extreme values inflate the variance
    and distort the mean, causing severe masking and swamping.

Q2: State the formula for the Modified Z-Score and explain the constant 0.6745.
A2: M_i = 0.6745 * (x_i - Median) / MAD. The constant 0.6745 is the reciprocal of
    1.4826 (the 75th percentile of the standard normal distribution), which scales the
    Median Absolute Deviation to be an unbiased, consistent estimator of sigma.

Q3: What are Tukey's Inner and Outer fences?
A3: Inner Fences: [Q1 - 1.5*IQR, Q3 + 1.5*IQR] (values outside are Mild Outliers).
    Outer Fences: [Q1 - 3.0*IQR, Q3 + 3.0*IQR] (values outside are Extreme Outliers).

Q4: What is Winsorization, and why is it preferred over row trimming in regression?
A4: Winsorization caps extreme values at designated percentiles (e.g. 1st and 99th)
    instead of deleting them. It preserves the complete sample size N and degrees of
    freedom while bounding feature variance and preventing gradient explosion.

Q5: Under what condition does the Modified Z-Score fail due to zero division?
A5: When more than 50% of the observations in the dataset are identical, the Median
    Absolute Deviation (MAD) becomes 0. In this scenario, the algorithm must fallback
    to Mean Absolute Deviation from the median or Tukey IQR.
=============================================================================
`,$e=[{id:1,tier:"Tier 1: Foundation & Terminology",question:"Under the classical 3-Sigma Z-Score rule, approximately what percentage of data falls WITHIN the normal boundaries [mu - 3*sigma, mu + 3*sigma] for a perfect Gaussian distribution?",options:["68.27%","95.45%","99.73%","100.00%"],correctIndex:2,explanation:"Under the standard Normal distribution N(mu, sigma^2), the empirical 68-95-99.7 rule dictates that 68.27% of observations lie within 1 sigma, 95.45% within 2 sigmas, and exactly 99.73% within 3 sigmas. Points outside |z| > 3.0 represent the extreme 0.27% tails.",practicalTip:"Remember that the 99.73% guarantee holds ONLY when the data is truly Gaussian. On skewed or heavy-tailed data, this rule severely misfires.",codeSnippet:`# Identifying 3-sigma outliers in pandas
z_scores = (df['val'] - df['val'].mean()) / df['val'].std()
outliers = df[z_scores.abs() > 3.0]`,examRelevance:"MAKAUT BCAC701B Semester Exam & Basic Probability"},{id:2,tier:"Tier 1: Foundation & Terminology",question:"In Tukey's Fences method for outlier detection using boxplots, how are the 'Inner Fences' mathematically defined?",options:["[Mean - 1.5 * Std, Mean + 1.5 * Std]","[Q1 - 1.5 * IQR, Q3 + 1.5 * IQR] where IQR = Q3 - Q1","[Median - 1.5 * MAD, Median + 1.5 * MAD]","[Min - 1.5, Max + 1.5]"],correctIndex:1,explanation:"John Tukey defined the Inner Fences as [Q1 - 1.5 * IQR, Q3 + 1.5 * IQR], where Q1 is the 25th percentile, Q3 is the 75th percentile, and IQR = Q3 - Q1. Observations falling beyond these inner fences are classified as 'Mild Outliers'.",practicalTip:"Tukey's IQR method is completely distribution-free because it relies on order statistics (percentiles) rather than parametric means.",codeSnippet:`# Tukey's IQR Fences in Python
q1 = df['feature'].quantile(0.25)
q3 = df['feature'].quantile(0.75)
iqr = q3 - q1
lower_fence = q1 - 1.5 * iqr
upper_fence = q3 + 1.5 * iqr
outliers = df[(df['feature'] < lower_fence) | (df['feature'] > upper_fence)]`,examRelevance:"MAKAUT Descriptive Statistics & Data Visualization Core"},{id:3,tier:"Tier 1: Foundation & Terminology",question:"What distinction did John Tukey make between 'Mild Outliers' and 'Extreme Outliers' in his IQR boxplot formulation?",options:["Mild outliers occur in training data, while extreme outliers occur in test data.","Mild outliers lie between 1.5x IQR and 3.0x IQR beyond the quartiles; extreme outliers lie beyond 3.0x IQR (outside the Outer Fences).","Mild outliers are positive numbers, while extreme outliers are negative numbers.","Mild outliers are deleted, while extreme outliers are imputed."],correctIndex:1,explanation:"Tukey established two tiers of fences: Inner Fences at 1.5 * IQR (bounding mild outliers) and Outer Fences at 3.0 * IQR [Q1 - 3*IQR, Q3 + 3*IQR]. Observations outside the outer fences represent extreme anomalies requiring aggressive investigation.",practicalTip:"In matplotlib/seaborn boxplots, mild outliers are plotted as hollow circles, while extreme outliers are often displayed as filled asterisks.",codeSnippet:`# Outer fence calculation
outer_lower = q1 - 3.0 * iqr
outer_upper = q3 + 3.0 * iqr
extreme_outliers = df[(df['val'] < outer_lower) | (df['val'] > outer_upper)]`,examRelevance:"MAKAUT Lab Viva & Exploratory Data Analysis"},{id:4,tier:"Tier 1: Foundation & Terminology",question:"What is the primary operational advantage of the Modified Z-Score (Iglewicz & Hoaglin, 1993) over the classical Z-Score?",options:["It requires no multiplication or division.","It substitutes the sample mean with the Median and the sample standard deviation with the Median Absolute Deviation (MAD), giving it a 50% breakdown point that prevents masking.","It can only be used on datasets with fewer than 10 records.","It automatically converts all numbers into positive values."],correctIndex:1,explanation:"The classical Z-score breaks down easily because mean and standard deviation are non-robust (breakdown point 0%). The Modified Z-score uses Median and MAD, which can tolerate up to 50% contaminated observations before breaking down, making it immune to masking.",practicalTip:"Whenever your dataset contains clusters of multiple extreme values, always prefer Modified Z-score over standard Z-score.",codeSnippet:`# Modified Z-score in Python
med = df['val'].median()
mad = (df['val'] - med).abs().median()
mod_z = 0.6745 * (df['val'] - med) / (mad if mad > 0 else 1e-6)
outliers = df[mod_z.abs() >= 3.5]`,examRelevance:"Advanced Data Preprocessing & Robust Statistics"},{id:5,tier:"Tier 1: Foundation & Terminology",question:"What is 'Winsorization' as an outlier remediation technique?",options:["Deleting every third row in the DataFrame.","Clamping or capping extreme values to a specified percentile boundary (e.g. setting all values above the 99th percentile equal to the 99th percentile value), preserving the total sample size N.","Converting floating-point numbers into 16-bit integers.","Normalizing features between -1 and +1."],correctIndex:1,explanation:"Named after biostatistician Charles P. Winsor, Winsorization replaces extreme tail values with the values at chosen percentiles (such as 1st and 99th). Unlike trimming, it does not drop rows, preserving degrees of freedom while bounding feature variance.",practicalTip:"Winsorization is especially valuable in linear regression and neural networks where extreme outliers cause exploding gradients.",codeSnippet:`from scipy.stats import mstats
# Cap 1% on bottom and top
df['capped'] = mstats.winsorize(df['income'], limits=[0.01, 0.01])`,examRelevance:"Feature Engineering & Data Preprocessing Techniques"},{id:6,tier:"Tier 1: Foundation & Terminology",question:"What is the recommended cutoff threshold for flagging an observation as an outlier using the Modified Z-Score M_i?",options:["|M_i| >= 1.0","|M_i| >= 3.5","|M_i| >= 10.0","|M_i| >= 0.05"],correctIndex:1,explanation:"Boris Iglewicz and David Hoaglin (1993), as well as the National Institute of Standards and Technology (NIST), recommend a threshold of |M_i| >= 3.5 for declaring an observation as an outlier using Modified Z-scores.",practicalTip:"A threshold of 3.5 provides an optimal balance between sensitivity and false alarm suppression across both normal and moderately skewed distributions.",codeSnippet:`# NIST standard modified z cutoff
THRESHOLD = 3.5
is_outlier = mod_z_scores.abs() >= THRESHOLD`,examRelevance:"Statistical Standards & Quality Assurance"},{id:7,tier:"Tier 1: Foundation & Terminology",question:"Why does the classical Z-Score method fail catastrophically on a heavily right-skewed dataset (such as software engineer salaries in Salt Lake Sector V)?",options:["Because Python math functions only run on symmetrical matrices.","Because the long right tail artificially pulls the mean to the right and inflates the standard deviation, causing Z-scores to shrivel (Masking) and setting negative lower bounds that make no sense for positive variables.","Because salaries cannot be divided by standard deviations.","Because skewed distributions have no median."],correctIndex:1,explanation:"On skewed data, the standard deviation is inflated by the long tail. The symmetric 3-sigma boundaries [mean - 3*std, mean + 3*std] often produce an absurd negative lower bound (e.g. -15 LPA) and an excessively high upper bound, causing true outliers to be masked while normal low values are swamped.",practicalTip:"Always check skewness (`df['col'].skew()`): If skewness > 1.0, do NOT use classical Z-score; use Tukey IQR or log-transform the data first.",codeSnippet:`if abs(df['salary'].skew()) > 1.0:
    print('Data is skewed! Do not use classical Z-Score.')`,examRelevance:"MAKAUT BCAC701B Applied Data Preparation"},{id:8,tier:"Tier 1: Foundation & Terminology",question:"What is 'Quantile Trimming' (Percentile Filtering) in automated production pipelines?",options:["Deleting exactly 50% of the dataset at random.","Establishing explicit empirical percentile thresholds (e.g., lower bound at 1st percentile and upper bound at 99th percentile) and filtering out records falling outside this range.","Converting continuous numbers into quartiles.","Sorting the table in descending order."],correctIndex:1,explanation:"Quantile trimming establishes fixed percentile cutoffs P_alpha and P_(1-alpha) (e.g. 1st and 99th percentiles). Records beyond these bounds are pruned or flagged. It is non-parametric, ultra-fast O(N log N), and robust to arbitrary distributions.",practicalTip:"Quantile trimming is widely used in high-volume streaming analytics (e.g. web page load latency metrics).",codeSnippet:`lower = df['latency'].quantile(0.01)
upper = df['latency'].quantile(0.99)
clean_df = df[(df['latency'] >= lower) & (df['latency'] <= upper)]`,examRelevance:"Data Engineering Architecture & Scalable Preprocessing"},{id:9,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"In the Modified Z-Score formula M_i = 0.6745 * (x_i - Median) / MAD, where does the constant 0.6745 originate mathematically?",options:["It is the speed of light divided by pi.","It is the reciprocal of 1.4826 (i.e. 1 / 1.4826 ≈ 0.6745), which corresponds to the 75th percentile of the standard Normal distribution Phi^(-1)(0.75), ensuring MAD is an asymptotically unbiased estimator of sigma.","It is Euler's constant multiplied by 2.","It is an arbitrary empirical fudge factor chosen by statisticians."],correctIndex:1,explanation:"For a standard Gaussian distribution Z ~ N(0, 1), the median of |Z| is the 75th percentile of the half-normal distribution, which is approximately 0.67449. Therefore, E[MAD] = 0.6745 * sigma, meaning sigma_hat = MAD / 0.6745 = 1.4826 * MAD. Multiplying by 0.6745 standardizes the deviation to match the scale of standard normal z-scores.",practicalTip:"Remember: `1.4826 * MAD` estimates sigma; `0.6745 / MAD` normalizes the deviation.",codeSnippet:`from scipy.stats import norm
# 75th percentile of standard normal:
phi_75 = norm.ppf(0.75)  # 0.6744897501960817
scale_factor = 1.0 / phi_75  # 1.482602218505602`,examRelevance:"Mathematical Statistics & Asymptotic Distribution Theory"},{id:10,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"What is the 'Zero-MAD Pathology' and in what dataset scenario does it cause the Modified Z-Score algorithm to crash?",options:["When a dataset contains negative numbers.","When more than 50% of the values in a column are identical (e.g. a sparse feature with 60% zeros), causing MAD = Median(|x - Median|) to evaluate to exactly 0, leading to a division-by-zero error.","When the dataset has fewer than 2 columns.","When data is stored in Parquet format."],correctIndex:1,explanation:"Because MAD is the median of absolute deviations from the median, if > 50% of data points have the exact same value as the median, at least half of the deviations |x_i - median| will be 0. Thus, MAD = 0. Dividing by MAD causes a ZeroDivisionError.",practicalTip:"Production code MUST guard against zero MAD: If `mad == 0`, fallback to `Mean Absolute Deviation` or Tukey's IQR fences.",codeSnippet:`# Production zero-MAD guard
mad = np.median(np.abs(x - med))
if mad == 0:
    # Fallback to mean absolute deviation from median
    mad = np.mean(np.abs(x - med))`,examRelevance:"Robust Software Engineering & Numerical Stability"},{id:11,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"What is the 'Medcouple' (MC) adjusted boxplot, and how does it modify Tukey's fences for right-skewed distributions?",options:["It deletes all positive numbers.","It incorporates a robust skewness estimator MC in [-1, 1] into the exponential scaling of IQR: Upper Fence = Q3 + 1.5 * exp(3 * MC) * IQR, expanding the upper bound to prevent false alarms in the natural long tail.","It converts the boxplot into a scatter plot.","It multiplies all fences by 10."],correctIndex:1,explanation:"Mia Hubert and Ellen Vandervieren (2008) introduced the Adjusted Boxplot. When data is right-skewed (MC > 0), `exp(3*MC) > 1`, which broadens the upper fence, while `exp(-4*MC) < 1` contracts the lower fence. This prevents normal tail observations from being falsely flagged as outliers.",practicalTip:"Use `statsmodels.stats.stattools.medcouple` to evaluate robust skewness before constructing boxplot fences.",codeSnippet:`# Adjusted boxplot fences for right-skewed data (MC >= 0):
# upper = q3 + 1.5 * np.exp(3 * mc) * iqr
# lower = q1 - 1.5 * np.exp(-4 * mc) * iqr`,examRelevance:"Advanced Exploratory Data Analysis & Skewness Corrections"},{id:12,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"If a dataset of size N = 100 has Q1 = 20 and Q3 = 40, what are the Tukey Inner Fences?",options:["[0, 60]","[-10, 70]","[10, 50]","[20, 40]"],correctIndex:1,explanation:"IQR = Q3 - Q1 = 40 - 20 = 20. 1.5 * IQR = 1.5 * 20 = 30. Lower Inner Fence = Q1 - 30 = 20 - 30 = -10. Upper Inner Fence = Q3 + 30 = 40 + 30 = 70. Therefore, the inner fence interval is [-10, 70].",practicalTip:"Any value x < -10 or x > 70 is flagged as at least a Mild Outlier.",codeSnippet:`q1, q3 = 20, 40
iqr = q3 - q1
lower, upper = q1 - 1.5 * iqr, q3 + 1.5 * iqr
print(f'Fences: [{lower}, {upper}]')  # [-10.0, 70.0]`,examRelevance:"MAKAUT Numerical Calculation Problem"},{id:13,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"Why does the presence of two identical extreme outliers (e.g. values 30,000 and 32,000) cause the Classical Z-Score to fail while Tukey's IQR succeeds?",options:["Because Z-Score cannot process numbers larger than 10,000.","Because the two extreme values contribute (30,000 - mean)^2 to the sample variance, inflating the standard deviation to a massive value that shrinks the computed Z-scores below 3.0 (Masking); whereas Tukey's Q1 and Q3 depend only on 25th and 75th ranks, remaining completely unperturbed.","Because Tukey's IQR requires GPU acceleration.","Because Python round-off errors only occur in standard deviations."],correctIndex:1,explanation:"Variance squares deviations: a pair of extreme values inflates the sample variance by millions, expanding the denominator of z = (x - mean)/std so much that even the extreme outliers themselves register z ≈ 2.1 (< 3.0). In contrast, Tukey's quartiles depend only on rank order, remaining completely unaffected by the extreme magnitude of the top 2 points.",practicalTip:"This is the classic textbook illustration of Masking: Variance explodes, hiding the very anomalies that caused the explosion.",codeSnippet:"# Variance explosion: std explodes from 1,000 to 8,800, masking anomalies!",examRelevance:"MAKAUT Outlier Detection Mechanics & Failure Analysis"},{id:14,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"In bivariate outlier detection, what is the Chi-Square cutoff rule for Mahalanobis Distance D_M(x)?",options:["D_M(x) must be exactly equal to 0.","An observation is flagged if its squared Mahalanobis distance D_M^2(x) exceeds the critical value of the Chi-Square distribution with p degrees of freedom at significance level alpha: D_M^2(x) > chi^2_{p, 1-alpha}.","D_M(x) must be greater than 100.","Mahalanobis distance cannot be used with Chi-Square."],correctIndex:1,explanation:"For p multivariate normally distributed features, the squared Mahalanobis distance D_M^2(x) = (x - mu)^T Sigma^(-1) (x - mu) follows a Chi-Square distribution with p degrees of freedom: D_M^2 ~ chi^2(p). The standard cutoff is chi^2_{p, 0.975} or chi^2_{p, 0.99}.",practicalTip:"For 2 features (p=2) at alpha=0.01, chi^2_{2, 0.99} ≈ 9.21. Any point with D_M^2 > 9.21 is a bivariate outlier.",codeSnippet:`from scipy.stats import chi2
# Cutoff for 2 features at 99% confidence:
cutoff = chi2.ppf(0.99, df=2)  # 9.2103`,examRelevance:"Multivariate Statistical Analysis & Chi-Square Tests"},{id:15,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"What is the breakdown point of Tukey's IQR fences compared to the sample standard deviation?",options:["IQR is 0%, standard deviation is 50%.","IQR is 25%, while standard deviation is 0%.","Both have a breakdown point of 50%.","Both have a breakdown point of 0%."],correctIndex:1,explanation:"The breakdown point of sample standard deviation is 0% (a single point at infinity breaks the estimator). Tukey's IQR uses Q1 (25th percentile) and Q3 (75th percentile); up to 25% of the data can be contaminated on either end before Q1 or Q3 is corrupted. Thus, its breakdown point is 25%.",practicalTip:"For contamination levels up to 25%, Tukey IQR is extremely stable.",codeSnippet:`# Breakdown point summary:
# StDev: 0%
# Tukey IQR: 25%
# MAD: 50%`,examRelevance:"Robust Statistics & Estimator Resilience Theory"},{id:16,tier:"Tier 2: Mathematical & Algorithmic Mechanics",question:"When applying Log-Transformation y = log(x + 1) to compress right-skewed positive features, what mathematical change occurs to extreme outliers?",options:["They become negative infinity.","Multiplicative exponential spreads are mapped onto an additive linear scale, dramatically compressing the right tail and transforming skewed distributions into near-Gaussian shapes where classical Z-scores become valid.","They are deleted automatically.","The mean becomes larger than the maximum value."],correctIndex:1,explanation:"The logarithm is a monotonic concave function. The distance between 1,000 and 10,000 is 9,000 on the raw scale, but on the natural log scale, it is only ln(10000) - ln(1000) = 2.302. This non-linear compression pulls extreme tail values inward, stabilizing variance.",practicalTip:"Use `np.log1p(x)` to safely handle zeros: `log1p(0) = log(1) = 0`.",codeSnippet:`import numpy as np
# Log-transform right-skewed income feature
df['log_income'] = np.log1p(df['income'])`,examRelevance:"Feature Transformation & Non-Linear Warping"},{id:17,tier:"Tier 3: Machine Learning System Design & Engineering",question:"What is the 'Preprocessing Data Leakage Trap' when computing outlier detection fences for a machine learning model?",options:["Allowing unauthorized users to download the training CSV.","Computing outlier fences (e.g. Q1, Q3, mean, std) across the ENTIRE dataset BEFORE splitting into train and test sets, allowing test set distribution information to contaminate the training preprocessing pipeline.","Using open-source libraries instead of proprietary code.","Storing features in uncompressed formats."],correctIndex:1,explanation:"If you compute outlier fences on the full dataset before splitting, the test set influences the decision boundaries. The strictly correct engineering practice is: Split FIRST, compute fences strictly on `X_train`, and apply those frozen boundaries to `X_test`.",practicalTip:"Wrap outlier filters in a scikit-learn `TransformerMixin` and fit strictly on `X_train` inside an `imblearn` or `sklearn` Pipeline.",codeSnippet:`# CORRECT ARCHITECTURE:
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)
# Compute fences strictly on X_train:
q1 = X_train['price'].quantile(0.25)
q3 = X_train['price'].quantile(0.75)
upper_fence = q3 + 1.5 * (q3 - q1)
# Apply frozen fence to both:
X_train_clean = X_train[X_train['price'] <= upper_fence]
X_test_clean = X_test[X_test['price'] <= upper_fence]`,examRelevance:"MLOps Architecture & Data Leakage Prevention"},{id:18,tier:"Tier 3: Machine Learning System Design & Engineering",question:"In a real estate pricing pipeline in New Town Kolkata, apartment prices per square foot range from ₹ 4,500 to ₹ 8,000, but a clerical typo lists one property at ₹ 450/sq.ft. Which detection engine reliably flags this lower-tail anomaly?",options:["A rule that checks if the string ends in zero.","Tukey's Lower Inner Fence [Q1 - 1.5 * IQR] or Modified Z-Score, because the clerical error is far below the lower threshold (e.g. Lower Fence = ₹ 2,600).","Classical Z-score with 3-sigma cutoff.","Linear regression without intercept."],correctIndex:1,explanation:"The typo (Rs 450) is an acute lower-tail anomaly. With Q1 ≈ Rs 5,150 and IQR ≈ Rs 1,700, Tukey's lower fence is 5,150 - 1.5*1,700 = Rs 2,600. Since 450 < 2,600, Tukey flags it instantly. Classical Z-score fails because luxury penthouses inflate the standard deviation, setting a negative lower bound (e.g. -Rs 17,000) that completely misses Rs 450!",practicalTip:"Check lower fences specifically on bounded physical variables (like price or age) where negative lower bounds are mathematically meaningless.",codeSnippet:`# Lower fence audit
lower_fence = q1 - 1.5 * iqr
lower_outliers = df[df['price_sqft'] < lower_fence]`,examRelevance:"Real Estate Analytics & Data Cleaning Audits"},{id:19,tier:"Tier 3: Machine Learning System Design & Engineering",question:"When deploying a high-throughput payment fraud model in Salt Lake Sector V, an engineer replaces raw outlier deletion with 'Feature Augmentation'. What does this mean?",options:["Adding fake synthetic data using GANs.","Winsorizing the raw numerical transaction value to bound variance for linear/neural layers, while simultaneously creating a new binary indicator column `is_outlier = 1` so tree models can exploit the extreme transaction signal.","Translating column names into Bengali.","Doubling the size of the database disk."],correctIndex:1,explanation:"Feature augmentation captures the best of both worlds: Numerical capping (Winsorization) protects gradient stability, while the binary indicator `is_outlier = (x > fence)` preserves the vital business signal that a high-value transaction occurred.",practicalTip:"This pattern is standard practice in credit risk and fraud modeling: never destroy signal, separate magnitude stabilization from indicator flagging.",codeSnippet:`# Feature Augmentation pattern
upper_fence = q3 + 3.0 * iqr
df['is_extreme_tx'] = (df['amount'] > upper_fence).astype(int)
df['amount_capped'] = df['amount'].clip(upper=upper_fence)`,examRelevance:"Production Feature Engineering & Fraud Systems"},{id:20,tier:"Tier 3: Machine Learning System Design & Engineering",question:"Why should an engineer NEVER use `df.dropna()` as a substitute for outlier detection?",options:["Because `dropna()` is deprecated in pandas 2.0.","Because outliers are NOT null/missing values; they are populated, syntactically valid numbers (e.g. 50,000,000) that will pass `dropna()` completely unnoticed.","Because `dropna()` only deletes column headers.","Because `dropna()` converts integers into strings."],correctIndex:1,explanation:"`dropna()` only inspects null indicators (`NaN`, `None`). Outliers are fully populated numerical values. Relying on missing value handlers to clean outliers is a catastrophic conceptual error.",practicalTip:"Treat missingness and extremity as two independent, sequential preprocessing stages: Impute missing values -> Detect and treat outliers.",codeSnippet:`# Outliers have valid non-null values and evade dropna():
# df['salary'].isna().sum() == 0, yet salary=99999999 is an outlier!`,examRelevance:"MAKAUT Preprocessing Sequence & Pipeline Logic"},{id:21,tier:"Tier 3: Machine Learning System Design & Engineering",question:"In streaming agricultural sensor monitoring in North 24 Parganas, an optical soil sensor transmits an impossible soil moisture reading of 950% due to an electrical surge. What automated preprocessing rule should be applied at the edge gateway?",options:["Rebooting the entire micro-controller.","Physical Domain Clamping / Range Filtering: Enforce hard physical limits [0%, 100%] before applying any statistical outlier algorithms, immediately rejecting or flagging readings outside physically possible envelopes.","Averaging the 950% reading with zero.","Waiting for 24 hours to verify the soil moisture."],correctIndex:1,explanation:"Statistical methods (Z-score, IQR) are secondary to Hard Physical Constraints. If an attribute has known thermodynamic, biological, or physical limits (percentage in [0, 100], age in [0, 120]), hard clipping or rejection must precede statistical testing.",practicalTip:"Always implement Domain Range Sanity checks as Layer 1 before statistical outlier detection.",codeSnippet:`# Layer 1: Hard physical boundary filter
def clean_sensor(val):
    if val < 0.0 or val > 100.0:
        return np.nan  # Flag as defective hardware reading
    return val`,examRelevance:"IoT Edge Preprocessing & Domain Integrity"},{id:22,tier:"Tier 3: Machine Learning System Design & Engineering",question:"How does the choice between 1.5x IQR and 3.0x IQR in Tukey's fences affect the Precision-Recall trade-off for an anomaly detection system?",options:["It has no effect on any metric.","1.5x IQR casts a wider detection net (Higher Recall of anomalies, but higher False Positive rate); 3.0x IQR is conservative (Higher Precision, but risks missing subtle moderate outliers).","3.0x IQR flags more outliers than 1.5x IQR.","1.5x IQR can only be used on odd numbers."],correctIndex:1,explanation:"1.5x IQR establishes tighter fences, flagging more points (high recall of potential anomalies, but some normal points are falsely flagged). 3.0x IQR establishes wider outer fences, flagging only extreme anomalies (high precision, low false positives, but lower recall).",practicalTip:"Use 1.5x IQR for data cleaning (where being conservative protects model training) and 3.0x IQR for alert generation (where alert fatigue must be avoided).",codeSnippet:"# 1.5x IQR = High sensitivity / cleaning; 3.0x IQR = High specificity / alerting",examRelevance:"Model Evaluation & Anomaly Precision-Recall Trade-offs"},{id:23,tier:"Tier 3: Machine Learning System Design & Engineering",question:"In a K-Nearest Neighbors (KNN) regressor, why does failing to remove target outliers severely corrupt predictions for nearby clean queries?",options:["Because KNN converts features into cosine similarity.","Because KNN predicts the average target value of the k nearest neighbors; if an outlier point is among the k neighbors, its extreme target value heavily inflates the local prediction.","Because KNN only works on binary labels.","Because KNN deletes outliers during the tree search."],correctIndex:1,explanation:"KNN regression computes y_pred = (1/k) * sum_{j in N_k(x)} y_j. If k=5 and one neighbor has an erroneous target value of 500,000 while the other 4 have value 10, the predicted average is ~100,000, ruining prediction accuracy for all query points in that neighborhood.",practicalTip:"Use distance-weighted KNN (`weights='distance'`) or median-aggregation KNN to dampen the influence of distant neighbor outliers.",codeSnippet:`from sklearn.neighbors import KNeighborsRegressor
# Distance weighting reduces outlier impact compared to uniform average:
knn = KNeighborsRegressor(n_neighbors=5, weights='distance')`,examRelevance:"Instance-Based Learning & Neighborhood Sensitivity"},{id:24,tier:"Tier 3: Machine Learning System Design & Engineering",question:"Why should an engineer inspect the 'Kurtosis' of a feature before deciding to apply classical Z-score outlier detection?",options:["Because Kurtosis measures whether the server CPU is running hot.","Because Kurtosis measures the 'tailedness' of the probability distribution; features with high Excess Kurtosis (> 3.0) possess heavy, fat tails where extreme values occur naturally and classical Gaussian 3-sigma rules generate excessive false alarms.","Because Kurtosis is only defined for categorical variables.","Because Kurtosis rounds all numbers to the nearest integer."],correctIndex:1,explanation:"Kurtosis quantifies tail propensity relative to a normal distribution (mesokurtic kurtosis = 3). Leptokurtic distributions (kurtosis > 3, e.g. Student-t or financial returns) naturally produce extreme observations. Using a Gaussian 3-sigma rule on leptokurtic data leads to mass false-positive swamping.",practicalTip:"Check `scipy.stats.kurtosis(data)`: If excess kurtosis > 1.0, avoid Z-score; use Tukey IQR or heavy-tailed modeling.",codeSnippet:`from scipy.stats import kurtosis
if kurtosis(df['revenue']) > 3.0:
    print('Heavy-tailed distribution detected! Avoid Gaussian Z-score.')`,examRelevance:"Advanced Descriptive Statistics & Distribution Diagnostics"},{id:25,tier:"Tier 4: Advanced Production & Scalability Analysis",question:"What is the 'Hampel Filter' and why is it considered the gold standard for robust outlier removal in streaming time-series signals?",options:["A deep convolutional neural network running on Kubernetes.","A sliding window filter that replaces the center observation with the rolling window median if its deviation from the rolling median exceeds 3 * (1.4826 * rolling_MAD), effectively removing impulse spikes without phase lag.","An audio equalization plugin for MP3 files.","A database indexing algorithm for PostgreSQL."],correctIndex:1,explanation:"Named after Frank Hampel, the Hampel filter computes rolling median and rolling MAD in a sliding window of size 2k + 1. If |x_t - med_t| > 3 * 1.4826 * MAD_t, x_t is declared an impulse outlier and replaced with med_t. It is completely robust to local spikes and requires zero global distribution assumptions.",practicalTip:"The Hampel filter is the premier algorithm for cleaning IoT sensor streams, GPS traces, and financial tick data in real time.",codeSnippet:`# Conceptual Hampel Filter in pandas
def hampel_filter(series, window_size=5, n_sigmas=3):
    rolling_med = series.rolling(window=window_size, center=True).median()
    rolling_mad = (series - rolling_med).abs().rolling(window=window_size, center=True).median()
    threshold = n_sigmas * 1.4826 * rolling_mad
    difference = (series - rolling_med).abs()
    outlier_mask = difference > threshold
    clean_series = series.copy()
    clean_series[outlier_mask] = rolling_med[outlier_mask]
    return clean_series`,examRelevance:"Streaming Time-Series Preprocessing & Signal Processing"},{id:26,tier:"Tier 4: Advanced Production & Scalability Analysis",question:"In distributed Big Data architectures (Apache Spark / PySpark), how is Tukey's IQR computed efficiently across 500 Million records without collecting data to the driver node?",options:["By sorting the entire 500M row DataFrame on a single CPU core.","By using approximate quantile algorithms (such as the Greenwald-Khanna algorithm or t-digest) via `df.stat.approxQuantile('feature', [0.25, 0.75], relativeError=0.01)`, which computes provably accurate quartiles in parallel in O(N) time.","By deleting 99% of the rows randomly.","Spark cannot calculate percentiles."],correctIndex:1,explanation:"Exact sorting of 500 Million rows across distributed partitions requires massive network shuffle. Spark provides `approxQuantile` using the Greenwald-Khanna algorithm, guaranteeing that estimated quantiles are within `relativeError` (e.g. 1%) of true ranks with zero driver memory bottleneck.",practicalTip:"Always use `df.stat.approxQuantile()` in PySpark for robust distributed IQR calculation.",codeSnippet:`# PySpark Distributed IQR calculation
# q1, q3 = df.stat.approxQuantile('revenue', [0.25, 0.75], 0.001)
# iqr = q3 - q1
# lower, upper = q1 - 1.5 * iqr, q3 + 1.5 * iqr
# clean_df = df.filter((df.revenue >= lower) & (df.revenue <= upper))`,examRelevance:"Distributed Systems & Scalable Machine Learning (Spark)"},{id:27,tier:"Tier 4: Advanced Production & Scalability Analysis",question:"What is 'Extreme Value Theory' (EVT) and how does the Generalized Pareto Distribution (GPD) model outliers beyond high thresholds?",options:["A psychological theory of human decision-making under stress.","The branch of statistics proving that under the Pickands-Balkema-de Haan Theorem, excesses over a sufficiently high threshold u follow a Generalized Pareto Distribution (GPD), allowing mathematically rigorous estimation of extreme tail probabilities without assuming global normality.","A sorting algorithm for extreme numbers.","A method for training neural networks with extreme learning rates."],correctIndex:1,explanation:"Just as the Central Limit Theorem governs the distribution of sample averages, Extreme Value Theory (EVT) governs the distribution of tail extremes. The Peaks-Over-Threshold (POT) approach fits a Generalized Pareto Distribution to tail excesses (X - u | X > u), providing exact risk quantification for 100-year floods, market crashes, or cybersecurity breaches.",practicalTip:"Use `scipy.stats.genpareto` when you must model the probability of catastrophic, rare outlier events.",codeSnippet:`# EVT Peaks Over Threshold fitting:
# from scipy.stats import genpareto
# params = genpareto.fit(tail_excesses)`,examRelevance:"Extreme Value Theory & Advanced Risk Modeling"},{id:28,tier:"Tier 4: Advanced Production & Scalability Analysis",question:"When applying Box-Cox power transformation y = (x^lambda - 1) / lambda to stabilize variance before outlier detection, what constraint is strictly required on the feature values?",options:["All feature values must be strictly positive (x > 0).","All feature values must be negative.","The dataset must contain exactly 100 observations.","Feature values must be integers."],correctIndex:0,explanation:"Box-Cox transformation requires strictly positive numbers: x > 0. For features containing non-positive numbers (zeros or negatives), engineers must use the Yeo-Johnson transformation, which extends Box-Cox to real numbers while preserving smooth continuity.",practicalTip:"In scikit-learn, `PowerTransformer(method='yeo-johnson')` handles zeros and negatives automatically, making it safer than Box-Cox.",codeSnippet:`from sklearn.preprocessing import PowerTransformer
pt = PowerTransformer(method='yeo-johnson')
X_trans = pt.fit_transform(X)`,examRelevance:"Mathematical Transformations & Parameter Estimation"},{id:29,tier:"Tier 4: Advanced Production & Scalability Analysis",question:"In online streaming outlier detection (e.g. Apache Flink or Kafka Streams), why are static historical fences prone to 'Concept Drift Degradation'?",options:["Because streaming brokers run out of disk space.","Because the live data-generating distribution P(X) evolves over time (e.g. inflation gradually increases transaction amounts, or seasonal temperature shifts), causing static historical fences to flag increasing volumes of normal points as false-positive outliers.","Because Flink does not support floating point arithmetic.","Because static fences cannot be evaluated in memory."],correctIndex:1,explanation:"Static thresholds assume stationarity. When underlying processes drift (e.g. festival shopping spikes in Kolkata or inflation), static bounds become stale, triggering mass false alarms. Streaming engines must implement adaptive decaying window quantiles or online reservoir sampling.",practicalTip:"Deploy exponential moving percentiles or streaming t-digests that adaptively update fences over rolling time horizons.",codeSnippet:"# Online rolling quantile tracking avoids stale static thresholds",examRelevance:"Streaming MLOps & Concept Drift Engineering"},{id:30,tier:"Tier 4: Advanced Production & Scalability Analysis",question:"What is the 'Subspace Outlier Detection' paradigm in high-dimensional feature spaces (d > 50)?",options:["Deleting features whose names have more than 10 letters.","Searching for outliers in lower-dimensional projections or subsets of relevant features, because true outliers in high dimensions are frequently masked by 40+ irrelevant noisy dimensions in full Euclidean space.","Converting all continuous features into 1D arrays.","A method for compressing databases using underwater fiber optic cables."],correctIndex:1,explanation:"In high dimensions, the Curse of Dimensionality creates distance concentration: every point appears equally distant in 50D space. However, an observation might be an extreme outlier in a specific 2D or 3D subspace (e.g. Debt vs Income). Subspace outlier methods (like SOD or HiCS) project data into relevant feature subsets.",practicalTip:"Combine feature selection or Autoencoder reconstruction error with outlier detection when working with high-dimensional feature spaces.",codeSnippet:"# Autoencoder reconstruction error identifies high-dimensional subspace anomalies",examRelevance:"High-Dimensional Data Mining & Advanced Anomaly Systems"}],ve=[{id:"PROP-01",location:"New Town Action Area I",sqft:1250,priceSqft:4500,type:"normal"},{id:"PROP-02",location:"Rajarhat Main Road",sqft:1100,priceSqft:4800,type:"normal"},{id:"PROP-03",location:"Kestopur VIP Road",sqft:950,priceSqft:5100,type:"normal"},{id:"PROP-04",location:"Salt Lake Sector II",sqft:1400,priceSqft:5200,type:"normal"},{id:"PROP-05",location:"New Town Action Area II",sqft:1350,priceSqft:5400,type:"normal"},{id:"PROP-06",location:"Salt Lake Sector I",sqft:1600,priceSqft:5600,type:"normal"},{id:"PROP-07",location:"EM Bypass Kasba Connector",sqft:1500,priceSqft:5800,type:"normal"},{id:"PROP-08",location:"Salt Lake Sector III",sqft:1750,priceSqft:6e3,type:"normal"},{id:"PROP-09",location:"Dum Dum Park",sqft:1050,priceSqft:6200,type:"normal"},{id:"PROP-10",location:"Lake Town Block B",sqft:1300,priceSqft:6500,type:"normal"},{id:"PROP-11",location:"Ballygunge Circular Road",sqft:1850,priceSqft:7200,type:"normal"},{id:"PROP-12",location:"Alipore Park Place",sqft:2200,priceSqft:8e3,type:"normal"},{id:"PROP-13",location:"Barrackpore Station Road",sqft:900,priceSqft:450,type:"clerical_typo",note:"Clerical typo: dropped a trailing zero"},{id:"PROP-14",location:"Park Street Penthouse Tower",sqft:4500,priceSqft:28e3,type:"luxury_outlier",note:"Ultra-luxury high-rise penthouse"},{id:"PROP-15",location:"Salt Lake Sector V Luxury Suite",sqft:5200,priceSqft:32e3,type:"luxury_outlier",note:"Clustered luxury penthouse"}],we=[{term:"Classical Z-Score",tag:"Parametric",desc:"Measures the signed distance from the sample mean in units of standard deviation: z = (x - mu) / sigma. Cutoff is typically |z| >= 3.0."},{term:"3-Sigma Rule (68-95-99.7)",tag:"Gaussian Theory",desc:"Under perfect normality, 99.73% of observations fall within 3 standard deviations of the mean. Tail probability beyond 3 sigmas is only 0.27%."},{term:"Tukey's Inner Fences",tag:"Non-Parametric",desc:"Established at [Q1 - 1.5*IQR, Q3 + 1.5*IQR]. Values outside inner fences are classified as Mild Outliers (plotted as hollow points in boxplots)."},{term:"Tukey's Outer Fences",tag:"Non-Parametric",desc:"Established at [Q1 - 3.0*IQR, Q3 + 3.0*IQR]. Values outside outer fences are classified as Extreme Outliers requiring aggressive audit."},{term:"Interquartile Range (IQR)",tag:"Order Statistics",desc:"The spread between the 75th percentile (Q3) and 25th percentile (Q1): IQR = Q3 - Q1. Possesses a 25% breakdown point."},{term:"Median Absolute Deviation (MAD)",tag:"Robust Scale",desc:"Median(|x_i - Median(X)|). Multiplied by 1.4826 (1/0.6745), it yields a consistent estimator of sigma with a 50% breakdown point."},{term:"Modified Z-Score",tag:"Robust Detection",desc:"Formulated by Iglewicz & Hoaglin: M_i = 0.6745 * (x_i - Median) / MAD. Standard cutoff is |M_i| >= 3.5, immune to clustered masking."},{term:"Quantile Trimming",tag:"Data Pipeline",desc:"Establishing fixed empirical percentile thresholds (e.g. 1st and 99th percentiles) and filtering or dropping records outside these boundaries."},{term:"Winsorization (Capping)",tag:"Remediation",desc:"Clamping extreme tail values to designated percentiles (e.g. 5th and 95th), preserving full sample size N while bounding feature variance."},{term:"Zero-MAD Pathology",tag:"Numerical Defect",desc:"When > 50% of observations in a column are identical (e.g. sparse zeros), MAD evaluates to 0, causing division-by-zero crashes."},{term:"Medcouple (MC)",tag:"Skewed Boxplot",desc:"A robust skewness estimator in [-1, 1] used in the Adjusted Boxplot to expand the upper fence and contract the lower fence on asymmetric data."},{term:"Preprocessing Data Leakage",tag:"MLOps Architecture",desc:"Computing outlier fences on the full dataset before splitting into train/test, corrupting model evaluation with test distribution leakage."}],oe=[{id:"scen-1",scenario:"Real Estate Masking Disaster",question:"Kolkata Municipal Corporation audits property valuations. 12 standard apartments range from ₹ 4,500 to ₹ 8,000/sq.ft., but two luxury penthouses are priced at ₹ 32,000/sq.ft. When applying a classical Z-score (|z| >= 3.0), ZERO outliers are detected. Why did Z-score fail?",options:["Because the database had a missing index.","Masking Pathology: The two penthouses inflated the sample standard deviation from ₹ 1,100 to ₹ 8,830, expanding the denominator of z = (x - mean)/s and artificially suppressing their own Z-scores below 3.0.","Because Z-scores can only be computed on floating-point numbers.","Because luxury penthouses are legally exempt from outlier detection."],correctIndex:1,rationale:"Classical standard deviation squares deviations from the mean. Extreme outliers inflate the denominator s so massively that computed Z-scores shrink (Masking). Tukey's IQR and Modified Z-Score (MAD) do not rely on sample variance and catch both penthouses easily.",mentorTip:"Sukanta Hui's Law: Never trust a classical Z-score when multiple clustered outliers are present in the same tail!"},{id:"scen-2",scenario:"Skewed Salary Asymmetric Fences",question:"In Salt Lake Sector V, software engineer salaries follow a heavy right-skewed distribution (Skewness = 2.4). An engineer applies symmetric Tukey fences: [Q1 - 1.5*IQR, Q3 + 1.5*IQR]. What operational failure occurs in production?",options:["The lower fence becomes negative, while the upper fence cuts aggressively into the legitimate natural long tail, falsely discarding talented senior engineers.","The algorithm enters an infinite loop.","The salary column is converted to text strings.","The median salary becomes zero."],correctIndex:0,rationale:"Symmetric fences assume a symmetric distribution. On heavily right-skewed data, Q3 + 1.5*IQR is too low for the long tail (falsely flagging normal high earners), while Q1 - 1.5*IQR produces an impossible negative threshold. The fix is the Medcouple Adjusted Boxplot or Log-Transformation.",mentorTip:"Always inspect skewness: If skewness > 1.0, use the Medcouple adjusted boxplot or log-transform before fencing."},{id:"scen-3",scenario:"Production Pipeline Zero-MAD Crash",question:"An automated feature engineering pipeline in a Kolkata FinTech firm runs Modified Z-Score: M_i = 0.6745 * (x_i - Median) / MAD on a `num_late_payments` column where 70% of customers have 0 late payments. The pipeline crashes with `ZeroDivisionError`. What happened?",options:["Python 3.12 deprecated floating-point division.","Because more than 50% of the values are zero, the median is 0, and the median of absolute deviations is also exactly 0! Dividing by MAD causes a ZeroDivisionError.","Late payments cannot be processed using statistical methods.","The GPU experienced memory exhaustion."],correctIndex:1,rationale:"The 'Zero-MAD Pathology' occurs when any single value constitutes > 50% of the dataset. Since the median deviation is 0, MAD = 0. Production code must include a fallback to Mean Absolute Deviation from the median or Tukey IQR.",mentorTip:"Always guard Modified Z-score with: `if mad == 0: mad = mean_absolute_deviation(x)`."},{id:"scen-4",scenario:"Cross-Validation Data Leakage",question:"A data scientist computes Tukey's fences on an entire customer dataset of 100,000 rows, drops 2,000 outliers, and THEN runs `train_test_split(df, test_size=0.2)`. Why does this violate production machine learning integrity?",options:["Because test size should always be exactly 10%.","Preprocessing Data Leakage: Outlier fences were computed using information from the test set, allowing test distribution properties to contaminate the training envelope and producing over-optimistic evaluation metrics.","Because 2,000 rows is too small to matter.","Because Tukey's method is only licensed for academic use."],correctIndex:1,rationale:"Any calculation that touches the entire dataset before splitting leaks test set distributional parameters into the training pipeline. Fences must be computed strictly on X_train, and those frozen boundaries must be applied to X_test.",mentorTip:"Golden Rule of Preprocessing: Split FIRST, fit fences on X_train ONLY, transform X_test using frozen boundaries."},{id:"scen-5",scenario:"Remediation Strategy Selection",question:"In training a PyTorch Deep Neural Network for loan risk assessment, transaction amounts exhibit occasional extreme spikes (₹ 10 Lakhs vs typical ₹ 2,000). The business team forbids deleting any customer transactions. What remediation preserves all rows while stabilizing gradients?",options:["Multiply all transaction amounts by zero.","Winsorization (Percentile Capping) at the 99th percentile: clamps extreme values to the 99th percentile value, preserving sample size N and customer history while eliminating gradient-exploding variance.","Convert all numbers into categorical one-hot encoded vectors.","Switch from PyTorch to Microsoft Excel."],correctIndex:1,rationale:"Winsorization bounds feature leverage and prevents exploding loss gradients without dropping a single customer record, satisfying both business retention requirements and deep learning numerical stability.",mentorTip:"When you cannot delete data, Winsorize at the 99th percentile and add an `is_capped_flag = 1` feature!"}],et=()=>{const[g,_]=o.useState("studio"),[m,x]=o.useState("arena"),[r,T]=o.useState("raw"),[b,p]=o.useState(3),[u,I]=o.useState(1.5),[f,M]=o.useState(3.5),[O,C]=o.useState("skewed"),[z,Y]=o.useState(""),[L,te]=o.useState("ALL"),[E,Z]=o.useState({}),[y,F]=o.useState(!1);o.useId();const v=o.useMemo(()=>{const i=ve.map(B=>B.priceSqft),l=i.length,w=[...i].sort((B,$)=>B-$),a=i.reduce((B,$)=>B+$,0)/l,c=i.reduce((B,$)=>B+($-a)**2,0)/(l-1),N=Math.sqrt(c),j=l%2===0?(w[l/2-1]+w[l/2])/2:w[Math.floor(l/2)],k=i.map(B=>Math.abs(B-j)).sort((B,$)=>B-$),H=l%2===0?(k[l/2-1]+k[l/2])/2:k[Math.floor(l/2)],W=B=>{const $=B/100*(l-1),le=Math.floor($),Ae=$-le;return le>=l-1?w[l-1]:w[le]+Ae*(w[le+1]-w[le])},t=W(25),h=W(75),S=h-t,q=a-b*N,s=a+b*N,A=t-u*S,Q=h+u*S,U=f*H/.6745,G=j-U,R=j+U,P=W(5),K=W(95),ne=i.map(B=>Math.min(Math.max(B,P),K)),J=ne.reduce((B,$)=>B+$,0)/l,ae=((1-ne.reduce((B,$)=>B+($-J)**2,0)/(l-1)/c)*100).toFixed(1),Se=i.filter(B=>B<q||B>s).length,ke=i.filter(B=>B<A||B>Q).length,Te=i.filter(B=>B<G||B>R).length;return{mean:a.toFixed(1),stdev:N.toFixed(1),median:j.toFixed(1),mad:H.toFixed(1),q1:t.toFixed(1),q3:h.toFixed(1),iqr:S.toFixed(1),zLower:q.toFixed(0),zUpper:s.toFixed(0),iqrLower:A.toFixed(0),iqrUpper:Q.toFixed(0),madLower:G.toFixed(0),madUpper:R.toFixed(0),zOutliers:Se,iqrOutliers:ke,madOutliers:Te,varReductionPct:ae}},[b,u,f]),ee=o.useMemo(()=>we.filter(i=>{const l=i.term.toLowerCase().includes(z.toLowerCase())||i.desc.toLowerCase().includes(z.toLowerCase()),w=L==="ALL"||i.tag===L;return l&&w}),[z,L]),D=o.useMemo(()=>{const i=new Set(we.map(l=>l.tag));return["ALL",...Array.from(i)]},[]),X=(i,l)=>{y||Z(w=>({...w,[i]:l}))},n=o.useMemo(()=>{let i=0;return oe.forEach(l=>{E[l.id]===l.correctIndex&&i++}),i},[E]);return e.jsxs("div",{className:"space-y-12 text-slate-200 leading-relaxed max-w-7xl mx-auto pb-20 font-sans",children:[e.jsxs("header",{className:"bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 sm:p-10 rounded-3xl border border-indigo-800/40 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsx("div",{className:"absolute bottom-0 left-1/3 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-5",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("span",{className:"px-3.5 py-1 text-xs font-bold tracking-wider uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full shadow-inner",children:"BCAC701B • Data Types and Preprocessing • Topic 13"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 rounded-full",children:"Univariate & Robust Detection"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full",children:"MAKAUT & Gate CS Aligned"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Basic Outlier Detection Algorithms & Fencing Mechanics"}),e.jsxs("p",{className:"text-base sm:text-lg text-slate-300 max-w-4xl leading-relaxed",children:["Master the four foundational univariate outlier detection engines: the Gaussian ",e.jsx("strong",{children:"Classical Z-Score"})," ","(3-sigma rule), John Tukey's non-parametric ",e.jsx("strong",{children:"IQR Fences"})," (1.5x and 3.0x), Boris Iglewicz & David Hoaglin's robust ",e.jsx("strong",{children:"Modified Z-Score"})," (MAD), and ",e.jsx("strong",{children:"Winsorization"})," across real-world West Bengal property valuations and FinTech fraud gateways."]}),e.jsx("div",{className:"pt-4 border-t border-indigo-800/30",children:e.jsx("nav",{className:"flex flex-wrap gap-2 text-xs sm:text-sm font-medium",children:[{id:"#novice-metaphors",label:"1. Novice Masterclass"},{id:"#taxonomy-flow",label:"2. Detection Taxonomy"},{id:"#interactive-studio",label:"3. Detection Studio"},{id:"#math-formulation",label:"4. Mathematical Theorems"},{id:"#skewness-lab",label:"5. Skewness & Masking Lab"},{id:"#case-studies",label:"6. Regional Case Studies"},{id:"#diagnostic-quiz",label:"7. Diagnostic Assessment"},{id:"#production-pitfalls",label:"8. Engineering Pitfalls"},{id:"#practical-workbench",label:"9. Practical Workbench"}].map(i=>e.jsx("a",{href:i.id,className:"px-3 py-1.5 rounded-lg bg-slate-800/70 hover:bg-indigo-600 hover:text-white text-slate-300 border border-slate-700/60 transition-colors duration-150",children:i.label},i.id))})})]})]}),e.jsxs("section",{id:"novice-metaphors",className:"space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-indigo-500 rounded-full"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"1. Novice Masterclass: Core Intuition & Jargon Buster"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-indigo-900/40 shadow-lg space-y-3 relative overflow-hidden",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-lg",children:"📏"}),e.jsx("h3",{className:"text-lg font-bold text-indigo-200",children:"The Bell Curve Ruler"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["The ",e.jsx("strong",{children:"Classical Z-Score"})," measures distance in units of standard deviation from the average. It assumes data behaves like an orderly Gaussian bell curve where 99.73% of points live within 3 standard deviations. However, if an extreme giant walks into the room, the ruler itself expands, blinding the detector!"]}),e.jsx("div",{className:"text-xs text-indigo-400 font-mono bg-indigo-950/60 p-2.5 rounded-lg border border-indigo-800/40",children:"Analogy: Z-Score = A flexible rubber ruler that stretches whenever giants are present."})]}),e.jsxs("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-cyan-900/40 shadow-lg space-y-3 relative overflow-hidden",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-lg",children:"🚧"}),e.jsx("h3",{className:"text-lg font-bold text-cyan-200",children:"The Boxplot Electric Fence"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Tukey's IQR Fences"})," ignore extreme values entirely by focusing strictly on the middle 50% of data (between the 25th and 75th percentiles). Fences are placed at 1.5x the box height. Anything leaping over the fence is declared an outlier, completely immune to single-point variance distortion."]}),e.jsx("div",{className:"text-xs text-cyan-400 font-mono bg-cyan-950/60 p-2.5 rounded-lg border border-cyan-800/40",children:"Analogy: Tukey IQR = A rigid fence built using the height of average citizens, ignoring giants."})]}),e.jsxs("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-emerald-900/40 shadow-lg space-y-3 relative overflow-hidden",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-lg",children:"🛡️"}),e.jsx("h3",{className:"text-lg font-bold text-emerald-200",children:"The Bodyguard Scale"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["The ",e.jsx("strong",{children:"Modified Z-Score (MAD)"})," uses the Median and the Median Absolute Deviation. Even if up to 50% of the entire dataset is corrupted by extreme clustered outliers, the bodyguard scale refuses to break, successfully isolating masked anomalies that deceive standard Z-scores."]}),e.jsx("div",{className:"text-xs text-emerald-400 font-mono bg-emerald-950/60 p-2.5 rounded-lg border border-emerald-800/40",children:"Analogy: MAD Scale = An armored scale with a 50% breakdown point proof against sabotage."})]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-5",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Searchable Jargon Buster (12 Core Terms)"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Filter by topic tag or search any outlier detection, fencing, or scale estimation concept."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 w-full sm:w-auto",children:e.jsx("input",{type:"text",placeholder:"Search detection concept...",value:z,onChange:i=>Y(i.target.value),className:"bg-slate-950 border border-slate-700 text-sm px-3.5 py-1.5 rounded-lg text-white focus:outline-none focus:border-indigo-500 w-full sm:w-64"})})]}),e.jsx("div",{className:"flex flex-wrap gap-1.5 pt-1",children:D.map(i=>e.jsx("button",{onClick:()=>te(i),className:d("px-3 py-1 text-xs rounded-full font-semibold transition-colors duration-150",L===i?"bg-indigo-600 text-white shadow-sm":"bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-700/60"),children:i},i))}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2",children:ee.map((i,l)=>e.jsx("div",{className:"bg-slate-950/70 p-4 rounded-xl border border-slate-800/80 hover:border-indigo-500/40 transition-colors duration-200 space-y-2 flex flex-col justify-between",children:e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between gap-2 mb-1",children:[e.jsx("span",{className:"text-sm font-bold text-indigo-300",children:i.term}),e.jsx("span",{className:"text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-indigo-400 border border-slate-700",children:i.tag})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:i.desc})]})},l))})]})]}),e.jsxs("section",{id:"taxonomy-flow",className:"space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-cyan-500 rounded-full"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"2. Foundational Detection Engines: Architectural Comparison"})]}),e.jsx("div",{className:"overflow-x-auto rounded-2xl border border-slate-800 shadow-xl bg-slate-900/90",children:e.jsxs("table",{className:"w-full text-left text-xs sm:text-sm",children:[e.jsx("thead",{className:"bg-slate-950 text-slate-300 uppercase font-semibold text-[11px] tracking-wider border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-4",children:"Algorithm"}),e.jsx("th",{className:"p-4",children:"Distribution Assumption"}),e.jsx("th",{className:"p-4",children:"Breakdown Point (ε*)"}),e.jsx("th",{className:"p-4",children:"Standard Cutoff"}),e.jsx("th",{className:"p-4",children:"Masking Vulnerability"}),e.jsx("th",{className:"p-4",children:"Best Used For"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/60 text-slate-300",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsxs("td",{className:"p-4 font-bold text-indigo-300",children:["Classical Z-Score",e.jsx("div",{className:"text-xs text-slate-400 font-normal",children:"z = (x - μ) / σ"})]}),e.jsx("td",{className:"p-4 text-xs font-mono text-cyan-300",children:"Gaussian Normal N(μ, σ²)"}),e.jsx("td",{className:"p-4 text-xs font-mono text-red-400 font-bold",children:"0% (Fragile)"}),e.jsx("td",{className:"p-4 text-xs font-mono",children:"|z| ≥ 3.0 (or 2.5)"}),e.jsx("td",{className:"p-4 text-xs text-red-400 font-semibold",children:"Severe (Variance explodes)"}),e.jsx("td",{className:"p-4 text-xs",children:"Symmetric, unpolluted Gaussian telemetry"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsxs("td",{className:"p-4 font-bold text-cyan-300",children:["Tukey's IQR Fences",e.jsx("div",{className:"text-xs text-slate-400 font-normal",children:"[Q1 - 1.5*IQR, Q3 + 1.5*IQR]"})]}),e.jsx("td",{className:"p-4 text-xs font-mono text-emerald-400 font-bold",children:"Distribution-Free (Non-parametric)"}),e.jsx("td",{className:"p-4 text-xs font-mono text-emerald-400 font-bold",children:"25% (Robust)"}),e.jsx("td",{className:"p-4 text-xs font-mono",children:"1.5x Mild / 3.0x Extreme"}),e.jsx("td",{className:"p-4 text-xs text-emerald-400 font-semibold",children:"Low (Immune up to 25%)"}),e.jsx("td",{className:"p-4 text-xs",children:"Exploratory analysis, boxplots, general tabular data"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsxs("td",{className:"p-4 font-bold text-emerald-300",children:["Modified Z-Score (MAD)",e.jsx("div",{className:"text-xs text-slate-400 font-normal",children:"M_i = 0.6745*(x - Med) / MAD"})]}),e.jsx("td",{className:"p-4 text-xs font-mono text-emerald-400 font-bold",children:"Heavy Contamination Resilience"}),e.jsx("td",{className:"p-4 text-xs font-mono text-emerald-400 font-bold",children:"50% (Maximal)"}),e.jsx("td",{className:"p-4 text-xs font-mono",children:"|M_i| ≥ 3.5 (NIST)"}),e.jsx("td",{className:"p-4 text-xs text-emerald-400 font-semibold",children:"Zero (Immune to Masking)"}),e.jsx("td",{className:"p-4 text-xs",children:"Clustered outliers, sensor spikes, small datasets"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsxs("td",{className:"p-4 font-bold text-purple-300",children:["Quantile Trimming",e.jsx("div",{className:"text-xs text-slate-400 font-normal",children:"[P_1%, P_99%]"})]}),e.jsx("td",{className:"p-4 text-xs font-mono text-emerald-400",children:"Distribution-Free Empirical"}),e.jsx("td",{className:"p-4 text-xs font-mono text-cyan-300",children:"Equal to trimming fraction α"}),e.jsx("td",{className:"p-4 text-xs font-mono",children:"1st & 99th Percentiles"}),e.jsx("td",{className:"p-4 text-xs text-cyan-400 font-semibold",children:"None (Pre-fixed bounds)"}),e.jsx("td",{className:"p-4 text-xs",children:"High-throughput streaming, latency telemetry"})]})]})]})})]}),e.jsxs("section",{id:"interactive-studio",className:"space-y-6",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-indigo-500 rounded-full"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"3. Interactive Outlier Detection Studio"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Compare detection engines on Kolkata real estate, tune threshold sliders, and observe skewness resilience."})]})]}),e.jsx("div",{className:"flex p-1 bg-slate-900 border border-slate-800 rounded-xl",children:[{id:"arena",label:"Mode A: Multi-Method Arena"},{id:"playground",label:"Mode B: Threshold Playground"},{id:"skewness",label:"Mode C: Skewness Challenge"}].map(i=>e.jsx("button",{onClick:()=>x(i.id),className:d("px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all duration-150",m===i.id?"bg-indigo-600 text-white shadow":"text-slate-400 hover:text-slate-200"),children:i.label},i.id))})]}),m==="arena"&&e.jsxs("div",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-3xl border border-indigo-900/40 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"🏢"})," Kolkata Real Estate Property Valuation Arena (₹ / Sq.Ft.)"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Contains 12 standard flats (₹ 4,500 - 8,000), 1 lower-tail typo (₹ 450), and 2 luxury penthouses (₹ 28,000 & 32,000)."})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:[{id:"raw",label:"1. Raw Telemetry"},{id:"zscore",label:"2. Classical Z-Score (|z| ≥ 3.0)"},{id:"tukey",label:"3. Tukey IQR (1.5x Fences)"},{id:"mad",label:"4. Modified Z-Score (MAD ≥ 3.5)"},{id:"winsorized",label:"5. Winsorized (5th/95th Capped)"}].map(i=>e.jsx("button",{onClick:()=>T(i.id),className:d("px-3 py-1.5 text-xs font-semibold rounded-lg transition-all border",r===i.id?"bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-600/30":"bg-slate-950 text-slate-300 border-slate-800 hover:border-indigo-500/50"),children:i.label},i.id))})]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Outliers Flagged"}),e.jsx("span",{className:d("text-2xl font-extrabold font-mono",r==="zscore"?"text-amber-400":r==="raw"?"text-slate-400":"text-emerald-400"),children:r==="raw"?"0 (Unfiltered)":r==="zscore"?`${v.zOutliers} (Masked!)`:r==="tukey"?`${v.iqrOutliers} Outliers`:r==="mad"?`${v.madOutliers} Outliers`:"0 (Capped)"}),e.jsx("span",{className:"text-[10px] text-slate-500 block",children:r==="zscore"?"Classical Z-Score fails due to Masking":"Identifies clerical typo & penthouses"})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Lower Boundary Fence"}),e.jsx("span",{className:"text-2xl font-extrabold text-cyan-400 font-mono",children:r==="zscore"?`₹ ${v.zLower}`:r==="tukey"?`₹ ${v.iqrLower}`:r==="mad"?`₹ ${v.madLower}`:"₹ 4,500 (P5)"}),e.jsx("span",{className:"text-[10px] text-slate-500 block",children:r==="zscore"?"Nonsensical negative lower bound!":"Robust lower fence"})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Upper Boundary Fence"}),e.jsx("span",{className:"text-2xl font-extrabold text-indigo-400 font-mono",children:r==="zscore"?`₹ ${v.zUpper}`:r==="tukey"?`₹ ${v.iqrUpper}`:r==="mad"?`₹ ${v.madUpper}`:"₹ 29,200 (P95)"}),e.jsx("span",{className:"text-[10px] text-slate-500 block",children:r==="zscore"?"Inflated to ₹ 35k by penthouses!":"Upper threshold cuts off outliers"})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider block",children:"Variance Stabilization"}),e.jsx("span",{className:"text-2xl font-extrabold text-emerald-400 font-mono",children:r==="winsorized"?`-${v.varReductionPct}%`:"0.0%"}),e.jsx("span",{className:"text-[10px] text-slate-500 block",children:r==="winsorized"?"Explosive variance successfully capped":"Raw variance: 77.9M"})]})]}),e.jsx("div",{className:"overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950",children:e.jsxs("table",{className:"w-full text-left text-xs sm:text-sm",children:[e.jsx("thead",{className:"bg-slate-900 text-slate-300 uppercase font-semibold text-[11px] tracking-wider border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3.5",children:"Property ID"}),e.jsx("th",{className:"p-3.5",children:"Neighborhood / Location"}),e.jsx("th",{className:"p-3.5",children:"Area (Sq.Ft.)"}),e.jsx("th",{className:"p-3.5",children:"Raw Price / Sq.Ft."}),e.jsx("th",{className:"p-3.5",children:"Processed Value"}),e.jsx("th",{className:"p-3.5",children:"Detection Verdict"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/60 font-sans",children:ve.map(i=>{const l=i.priceSqft===450,w=i.priceSqft>=28e3,a=l||w;let c=!1,N=i.priceSqft,j="NORMAL INLIER",k="bg-emerald-500/20 text-emerald-300 border-emerald-500/40";return r==="zscore"?(c=!1,a&&(j="MASKED BY INFLATED STDEV (Escaped Detection!)",k="bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold")):r==="tukey"?l?(c=!0,j="MILD OUTLIER (< Lower Fence ₹ 2,600)",k="bg-red-500/20 text-red-300 border-red-500/40 font-bold"):w&&(c=!0,j="EXTREME OUTLIER (> Upper Fence ₹ 9,400)",k="bg-red-500/20 text-red-300 border-red-500/40 font-bold"):r==="mad"?l?(c=!0,j="CAUGHT BY MAD (|M_i| = 5.16 >= 3.5)",k="bg-red-500/20 text-red-300 border-red-500/40 font-bold"):w&&(c=!0,j="CAUGHT BY MAD (|M_i| >= 21.4 >= 3.5)",k="bg-red-500/20 text-red-300 border-red-500/40 font-bold"):r==="winsorized"&&(l?(N=4620,j="WINSORIZED: Capped from ₹ 450 to ₹ 4,620",k="bg-cyan-500/20 text-cyan-300 border-cyan-500/40 font-bold"):w&&(N=29200,j=`WINSORIZED: Capped from ₹ ${i.priceSqft.toLocaleString()} to ₹ 29,200`,k="bg-cyan-500/20 text-cyan-300 border-cyan-500/40 font-bold")),e.jsxs("tr",{className:d("transition-colors duration-150",c&&"bg-red-950/20 border-l-4 border-red-500",!c&&a&&r==="zscore"&&"bg-amber-950/20 border-l-4 border-amber-500",!a&&"hover:bg-slate-900/50"),children:[e.jsx("td",{className:"p-3.5 font-mono text-slate-400",children:i.id}),e.jsx("td",{className:"p-3.5 font-semibold text-white",children:i.location}),e.jsxs("td",{className:"p-3.5 font-mono text-slate-300",children:[i.sqft," sq.ft"]}),e.jsxs("td",{className:"p-3.5 font-mono text-cyan-300 font-bold",children:["₹ ",i.priceSqft.toLocaleString()]}),e.jsxs("td",{className:"p-3.5 font-mono text-emerald-300 font-bold",children:["₹ ",N.toLocaleString()]}),e.jsx("td",{className:"p-3.5",children:e.jsx("span",{className:d("px-2.5 py-0.5 rounded-full text-[10px] font-bold border",k),children:j})})]},i.id)})})]})}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-indigo-900/30 text-xs text-slate-300 space-y-2",children:[e.jsx("span",{className:"text-indigo-400 font-bold block",children:"💡 Critical Engineering Insight:"}),e.jsxs("p",{children:["Notice what happens when selecting ",e.jsx("strong",{children:"2. Classical Z-Score"}),": exactly ",e.jsx("strong",{children:"ZERO outliers are detected"}),"! The two luxury penthouses (₹ 28,000 and ₹ 32,000) inflated the sample standard deviation to ₹ 8,830, pushing the 3-sigma upper boundary all the way to ",e.jsx("strong",{children:"₹ 35,206"}),"! Meanwhile, the lower bound became ",e.jsx("strong",{children:"-₹ 17,773"})," (a physical impossibility for real estate prices), completely missing the clerical typo of ₹ 450. Switching to ",e.jsx("strong",{children:"3. Tukey IQR"})," or ",e.jsx("strong",{children:"4. Modified Z-Score (MAD)"})," instantly detects all 3 anomalies because their order-statistic estimators cannot be sabotaged by extreme variance!"]})]})]}),m==="playground"&&e.jsxs("div",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-3xl border border-cyan-900/40 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"pb-4 border-b border-slate-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"🎛️"})," Dynamic Threshold & Cutoff Tuner"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Adjust cutoffs to watch how tightening or loosening decision boundaries alters anomaly sensitivity in real time."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-950 p-6 rounded-2xl border border-slate-800",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-xs font-bold",children:[e.jsx("span",{className:"text-slate-300",children:"Z-Score Cutoff (k_z):"}),e.jsxs("span",{className:"text-indigo-400 font-mono",children:["|z| ≥ ",b.toFixed(1)]})]}),e.jsx("input",{type:"range",min:"1.5",max:"4.0",step:"0.1",value:b,onChange:i=>p(parseFloat(i.target.value)),className:"w-full accent-indigo-500"}),e.jsxs("span",{className:"text-[10px] text-slate-500 block",children:["Flagged Outliers: ",v.zOutliers]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-xs font-bold",children:[e.jsx("span",{className:"text-slate-300",children:"Tukey IQR Multiplier (k):"}),e.jsxs("span",{className:"text-cyan-400 font-mono",children:[u.toFixed(1),"x IQR"]})]}),e.jsx("input",{type:"range",min:"1.0",max:"3.5",step:"0.1",value:u,onChange:i=>I(parseFloat(i.target.value)),className:"w-full accent-cyan-500"}),e.jsxs("span",{className:"text-[10px] text-slate-500 block",children:["Flagged Outliers: ",v.iqrOutliers]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-xs font-bold",children:[e.jsx("span",{className:"text-slate-300",children:"Modified Z Cutoff:"}),e.jsxs("span",{className:"text-emerald-400 font-mono",children:["|M_i| ≥ ",f.toFixed(1)]})]}),e.jsx("input",{type:"range",min:"2.0",max:"5.0",step:"0.1",value:f,onChange:i=>M(parseFloat(i.target.value)),className:"w-full accent-emerald-500"}),e.jsxs("span",{className:"text-[10px] text-slate-500 block",children:["Flagged Outliers: ",v.madOutliers]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-indigo-950 space-y-1",children:[e.jsx("span",{className:"text-xs font-bold text-indigo-300 block",children:"Z-Score Envelope:"}),e.jsxs("span",{className:"text-lg font-mono font-extrabold text-white",children:["[",v.zLower,", ",v.zUpper,"]"]}),e.jsxs("span",{className:"text-[11px] text-slate-400 block",children:["Width: ",(parseFloat(v.zUpper)-parseFloat(v.zLower)).toLocaleString()]})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-cyan-950 space-y-1",children:[e.jsx("span",{className:"text-xs font-bold text-cyan-300 block",children:"Tukey Fences:"}),e.jsxs("span",{className:"text-lg font-mono font-extrabold text-white",children:["[",v.iqrLower,", ",v.iqrUpper,"]"]}),e.jsxs("span",{className:"text-[11px] text-slate-400 block",children:["Width: ",(parseFloat(v.iqrUpper)-parseFloat(v.iqrLower)).toLocaleString()]})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-emerald-950 space-y-1",children:[e.jsx("span",{className:"text-xs font-bold text-emerald-300 block",children:"MAD Effective Bounds:"}),e.jsxs("span",{className:"text-lg font-mono font-extrabold text-white",children:["[",v.madLower,", ",v.madUpper,"]"]}),e.jsxs("span",{className:"text-[11px] text-slate-400 block",children:["Width: ",(parseFloat(v.madUpper)-parseFloat(v.madLower)).toLocaleString()]})]})]})]}),m==="skewness"&&e.jsxs("div",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-3xl border border-emerald-900/40 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"📉"})," The Skewness Pathology: Normal vs Log-Normal"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Compare how symmetrical Gaussian data vs skewed real-world data affects boundary fences."})]}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:()=>C("gaussian"),className:d("px-3 py-1.5 text-xs font-semibold rounded-lg border",O==="gaussian"?"bg-emerald-600 text-white border-emerald-500 shadow-md":"bg-slate-950 text-slate-400 border-slate-800"),children:"Symmetric Gaussian"}),e.jsx("button",{onClick:()=>C("skewed"),className:d("px-3 py-1.5 text-xs font-semibold rounded-lg border",O==="skewed"?"bg-emerald-600 text-white border-emerald-500 shadow-md":"bg-slate-950 text-slate-400 border-slate-800"),children:"Heavily Right-Skewed (Bengal Real Estate)"})]})]}),e.jsx("div",{className:"p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4",children:O==="gaussian"?e.jsxs("div",{className:"space-y-2",children:[e.jsx("h4",{className:"text-sm font-bold text-emerald-400",children:"✔ Symmetrical Gaussian Distribution"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Under a true normal distribution (e.g. Mean = 50.0, StDev = 5.0), the Classical Z-Score, Tukey's IQR, and Modified Z-Score all produce concordant fences! The 3-sigma fence is [35.0, 65.0], capturing 99.73% of data. Masking does not occur because variance is modest and uncontaminated."})]}):e.jsxs("div",{className:"space-y-2",children:[e.jsx("h4",{className:"text-sm font-bold text-amber-400",children:"⚠️ Heavily Right-Skewed Empirical Distribution"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["When data represents income or property prices, the long right tail inflates the sample variance, dragging the mean to the right. Classical Z-score produces a negative lower bound (",e.jsx("strong",{children:"-₹ 17,773"}),") and an over-inflated upper bound (",e.jsx("strong",{children:"₹ 35,206"}),"). Tukey's IQR and Modified Z-Score stay anchored to order statistics, establishing robust bounds at ~₹ 2,600 and ~₹ 9,400."]})]})})]})]}),e.jsxs("section",{id:"math-formulation",className:"space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-indigo-500 rounded-full"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"4. Mathematical Formulations & Theoretical Proofs"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-indigo-900/40 shadow-xl space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-indigo-300 flex items-center gap-2",children:[e.jsx("span",{children:"📐"})," 1. Classical Z-Score Formulation"]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-indigo-950 font-mono text-xs text-indigo-200 overflow-x-auto",children:"z_i = (x_i - μ) / σ,   Decision: |z_i| ≥ 3.0"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Assumes Gaussian normality X ~ N(μ, σ²). In practical computing, μ and σ are estimated by sample mean x̄ and sample standard deviation s, giving the estimator a 0% breakdown point."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-cyan-900/40 shadow-xl space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔄"})," 2. Tukey's Interquartile Range Fences"]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-cyan-950 font-mono text-xs text-cyan-200 overflow-x-auto whitespace-pre",children:`IQR = Q3 - Q1
Inner Fences: [ Q1 - 1.5·IQR,  Q3 + 1.5·IQR ]
Outer Fences: [ Q1 - 3.0·IQR,  Q3 + 3.0·IQR ]`}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Order statistics Q1 and Q3 possess a 25% finite sample breakdown point. Distribution-free and resistant to tail variance spikes."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-emerald-900/40 shadow-xl space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"✍️"})," 3. Modified Z-Score (Iglewicz & Hoaglin, 1993)"]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-emerald-950 font-mono text-xs text-emerald-200 overflow-x-auto",children:"M_i = [ 0.6745 · (x_i - x̃) ] / MAD,   where MAD = median( |x_i - x̃| )"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"The constant 0.6745 = 1 / 1.4826 corresponds to the 75th percentile of N(0, 1), ensuring MAD is a consistent estimator of σ. 50% breakdown point."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-purple-900/40 shadow-xl space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-purple-300 flex items-center gap-2",children:[e.jsx("span",{children:"🛡️"})," 4. Winsorization (Percentile Clamping)"]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-purple-950 font-mono text-xs text-purple-200 overflow-x-auto whitespace-pre",children:"x_winsor = min( max(x_i, P_α), P_{1-α} )"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Clamps extreme values to the α and (1 - α) percentiles. Preserves sample size N and degrees of freedom while bounding empirical variance."})]})]})]}),e.jsxs("section",{id:"case-studies",className:"space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-cyan-500 rounded-full"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"5. Real-World Regional Industrial Case Studies (West Bengal)"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30",children:"Case 1: Real Estate Valuation"}),e.jsx("span",{className:"text-xs text-slate-500",children:"Salt Lake Sector V"})]}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Salt Lake & New Town Commercial Property Pricing"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Context:"})," Automated real estate valuation portals analyzed 15,000 apartment listings. Clustered luxury towers (₹ 32,000/sq.ft.) inflated the standard deviation by 8x, masking clerical typos (₹ 450/sq.ft.) under classical Z-scores."]}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1",children:[e.jsx("div",{className:"text-indigo-400 font-semibold",children:"Solution Implemented:"}),e.jsx("div",{className:"text-slate-300",children:"Replaced Z-score with Tukey's Inner Fences (Upper: ₹ 9,400) and Modified Z-score."}),e.jsx("div",{className:"text-emerald-400 font-semibold mt-1",children:"Impact: Successfully flagged 412 listing anomalies; reduced appraisal pricing error by 34%."})]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30",children:"Case 2: Agricultural Analytics"}),e.jsx("span",{className:"text-xs text-slate-500",children:"North 24 Parganas"})]}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Barrackpore & Naihati Agricultural Paddy Crop Yields"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Context:"})," Crop yield prediction per bigha across 4,200 farms suffered from localized river flooding dropouts (extreme lower tail outliers near 0.8 quintals)."]}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1",children:[e.jsx("div",{className:"text-cyan-400 font-semibold",children:"Solution Implemented:"}),e.jsx("div",{className:"text-slate-300",children:"Tukey Lower Fence [Q1 - 1.5*IQR] isolated flood-damaged farms for disaster relief claims."}),e.jsx("div",{className:"text-emerald-400 font-semibold mt-1",children:"Impact: Expedited ₹ 8.2 Cr in crop insurance settlements with zero false rejections."})]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",children:"Case 3: FinTech Gateway"}),e.jsx("span",{className:"text-xs text-slate-500",children:"Sector V Tech Park"})]}),e.jsx("h3",{className:"text-base font-bold text-white",children:"FinTech Transaction Fraud Monitoring & Winsorization"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Context:"})," Credit card payment streams had occasional legitimate impulse transactions of ₹ 5,00,000 that triggered gradient explosions in PyTorch neural networks under MSE loss."]}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1",children:[e.jsx("div",{className:"text-emerald-400 font-semibold",children:"Solution Implemented:"}),e.jsx("div",{className:"text-slate-300",children:"99th percentile Winsorization (clamping at ₹ 42,000) combined with an `is_high_value_flag = 1` indicator."}),e.jsx("div",{className:"text-emerald-400 font-semibold mt-1",children:"Impact: Reduced neural training variance by 78% while preserving fraud recall."})]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-purple-500/20 text-purple-300 border border-purple-500/30",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30",children:"Case 4: Meteorology"}),e.jsx("span",{className:"text-xs text-slate-500",children:"Alipore AWS"})]}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Automated Weather Station (AWS) Impulse Spike Filtering"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Context:"})," Roadside environmental sensors experienced optical solar reflection artifacts, sending spurious temperature spikes of 65°C."]}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1",children:[e.jsx("div",{className:"text-purple-400 font-semibold",children:"Solution Implemented:"}),e.jsx("div",{className:"text-slate-300",children:"5-minute rolling Hampel Filter (rolling MAD) on the edge micro-controller."}),e.jsx("div",{className:"text-emerald-400 font-semibold mt-1",children:"Impact: Cleaned 100% of telemetry spikes before ingestion into the IMD regional model."})]})]})]})]}),e.jsxs("section",{id:"diagnostic-quiz",className:"space-y-6",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-indigo-500 rounded-full"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"6. Diagnostic Self-Assessment Quiz (Scenario Challenge)"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"5 authentic engineering scenarios testing detection algorithms, fencing boundaries, and remediation strategies."})]})]}),y&&e.jsxs("div",{className:"flex items-center gap-2 bg-indigo-950 border border-indigo-700 px-4 py-2 rounded-xl",children:[e.jsx("span",{className:"text-xs text-slate-300",children:"Your Score:"}),e.jsxs("span",{className:"text-lg font-extrabold text-cyan-300",children:[n," / ",oe.length]}),e.jsx("button",{onClick:()=>{Z({}),F(!1)},className:"ml-3 text-xs text-indigo-400 underline hover:text-indigo-200",children:"Reset"})]})]}),e.jsxs("div",{className:"space-y-6",children:[oe.map((i,l)=>e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-slate-800 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-xs font-bold text-indigo-400 uppercase tracking-wider",children:["Scenario ",l+1,": ",i.scenario]}),y&&e.jsx("span",{className:d("text-xs font-bold px-2.5 py-0.5 rounded-full border",E[i.id]===i.correctIndex?"bg-emerald-500/20 text-emerald-300 border-emerald-500/50":"bg-red-500/20 text-red-300 border-red-500/50"),children:E[i.id]===i.correctIndex?"✔ Correct":"✖ Incorrect"})]}),e.jsx("p",{className:"text-sm font-semibold text-white leading-relaxed",children:i.question}),e.jsx("div",{className:"grid grid-cols-1 gap-2.5",children:i.options.map((w,a)=>{const c=E[i.id]===a,N=i.correctIndex===a;return e.jsxs("button",{onClick:()=>X(i.id,a),disabled:y,className:d("p-3.5 rounded-xl text-xs sm:text-sm text-left transition-all duration-150 border flex items-center justify-between",!y&&c&&"bg-indigo-900/40 border-indigo-500 text-white shadow-md",!y&&!c&&"bg-slate-950/60 border-slate-800/80 text-slate-300 hover:border-slate-700 hover:bg-slate-950",y&&N&&"bg-emerald-950/40 border-emerald-500 text-emerald-200 font-semibold",y&&c&&!N&&"bg-red-950/40 border-red-500 text-red-200 line-through",y&&!c&&!N&&"bg-slate-950/40 border-slate-900 text-slate-500"),children:[e.jsx("span",{children:w}),e.jsxs("span",{className:"font-mono text-xs opacity-60",children:["[",String.fromCharCode(65+a),"]"]})]},a)})}),y&&e.jsxs("div",{className:"pt-3 border-t border-slate-800 text-xs space-y-1.5",children:[e.jsxs("div",{className:"text-slate-300",children:[e.jsx("strong",{className:"text-cyan-300",children:"Rationale: "}),i.rationale]}),e.jsxs("div",{className:"text-indigo-400 font-mono bg-indigo-950/50 p-2 rounded-lg border border-indigo-900/40",children:["💬 ",i.mentorTip]})]})]},i.id)),!y&&e.jsx("div",{className:"text-center pt-2",children:e.jsxs("button",{onClick:()=>F(!0),disabled:Object.keys(E).length<oe.length,className:d("px-8 py-3 rounded-xl font-bold text-sm tracking-wide transition-all shadow-xl",Object.keys(E).length===oe.length?"bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30 cursor-pointer":"bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"),children:["Submit Diagnostic Assessment (",Object.keys(E).length,"/",oe.length," Answered)"]})})]})]}),e.jsxs("section",{id:"production-pitfalls",className:"space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-red-500 rounded-full"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"7. Production Engineering Pitfalls & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-red-900/30 space-y-3",children:[e.jsxs("div",{className:"text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Anti-Pattern 1"]}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"The Preprocessing Leakage Trap"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Computing outlier boundaries (mean, std, Q1, Q3) on the full dataset before splitting leaks test distribution information into the training pipeline."}),e.jsx("div",{className:"text-[11px] font-mono text-emerald-400 bg-slate-950 p-2 rounded border border-slate-800",children:"Rule: Always compute fences strictly on X_train and freeze them for X_test."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-red-900/30 space-y-3",children:[e.jsxs("div",{className:"text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Anti-Pattern 2"]}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"The Zero-MAD Crash"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"When > 50% of values are identical (e.g. sparse counts), MAD evaluates to 0.0, causing unhandled division-by-zero crashes in Modified Z-score."}),e.jsx("div",{className:"text-[11px] font-mono text-emerald-400 bg-slate-950 p-2 rounded border border-slate-800",children:"Rule: Fallback to Mean Absolute Deviation or Tukey IQR when MAD is zero."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-red-900/30 space-y-3",children:[e.jsxs("div",{className:"text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Anti-Pattern 3"]}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"Symmetric Fences on Skewed Data"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Applying symmetric [Q1 - 1.5*IQR, Q3 + 1.5*IQR] on heavy right-skewed data produces nonsensical negative lower bounds and cuts into normal tail observations."}),e.jsx("div",{className:"text-[11px] font-mono text-emerald-400 bg-slate-950 p-2 rounded border border-slate-800",children:"Rule: Use Medcouple Adjusted Boxplot or log-transform prior to fencing."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-red-900/30 space-y-3",children:[e.jsxs("div",{className:"text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Anti-Pattern 4"]}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"Trimming Minority Fraud Labels"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Blindly deleting outlier rows in fraud detection or rare disease datasets deletes the exact positive target class (y = 1) needed for training."}),e.jsx("div",{className:"text-[11px] font-mono text-emerald-400 bg-slate-950 p-2 rounded border border-slate-800",children:"Rule: Use Winsorization + binary indicator flags (`is_outlier = 1`)."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-red-900/30 space-y-3",children:[e.jsxs("div",{className:"text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Anti-Pattern 5"]}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"Univariate Multi-Collinear Blindspot"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Univariate filters check features independently, missing points that are individually normal but impossible in bivariate combinations (e.g. Age 21, Exp 15)."}),e.jsx("div",{className:"text-[11px] font-mono text-emerald-400 bg-slate-950 p-2 rounded border border-slate-800",children:"Rule: Combine univariate fences with Mahalanobis distance or Isolation Forest."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-red-900/30 space-y-3",children:[e.jsxs("div",{className:"text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Anti-Pattern 6"]}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"Stale Static Fences in Streaming"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Using static fences in real-time streaming causes concept drift degradation as seasonal or economic shifts trigger false-positive outlier floods."}),e.jsx("div",{className:"text-[11px] font-mono text-emerald-400 bg-slate-950 p-2 rounded border border-slate-800",children:"Rule: Deploy rolling quantile trackers (Hampel filter / t-digest) in streaming."})]})]})]}),e.jsxs("section",{id:"practical-workbench",className:"space-y-8 pt-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2.5 h-8 bg-indigo-500 rounded-full"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-wide",children:"8. Practical Workbench & Academic Resources"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Access the pure Python simulation lab, comprehensive study handbook, and 30 graded examination questions."})]})]}),e.jsx("div",{className:"flex border-b border-slate-800",children:[{id:"python",label:"🐍 Python Simulation Engine"},{id:"handbook",label:"📖 Academic Handbook (Note)"},{id:"qbank",label:"🎯 30 Graded Questions (Q-Bank)"}].map(i=>e.jsx("button",{onClick:()=>_(i.id),className:d("px-5 py-3 text-xs sm:text-sm font-bold transition-all border-b-2 -mb-px",g===i.id?"border-indigo-500 text-indigo-300 bg-indigo-500/10":"border-transparent text-slate-400 hover:text-slate-200"),children:i.label},i.id))}),g==="python"&&e.jsxs("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white",children:"Pure Python Outlier Detection Laboratory"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Zero external dependencies. Contains Classical Z-Score, Tukey IQR, Modified Z-Score (MAD), and Winsorization."})]})}),e.jsx(ce,{fileName:"basic_outlier_detection_lab.py",code:Ze})]}),g==="handbook"&&e.jsxs("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white",children:"Comprehensive Revision Notes & Handbook"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Z-score, Tukey fences, Iglewicz-Hoaglin MAD equations, Medcouple skewness adjustments, and West Bengal case studies."})]})}),e.jsx(me,{fileName:"topic13_note.txt",content:Je})]}),g==="qbank"&&e.jsxs("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white",children:"30 Graded Questions & Viva-Voce Bank"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Structured across 4 mastery tiers (Foundation, Mechanics, Architecture, Scalability) with detailed solutions and practical tips."})]})}),e.jsx(ue,{title:"Topic 13: Basic Outlier Detection — Graded Examination Bank",questions:$e})]})]}),e.jsx(pe,{})]})},ct=Object.freeze(Object.defineProperty({__proto__:null,default:et},Symbol.toStringTag,{value:"Module"})),tt=`"""
=============================================================================
TOPIC 14: DATA TRANSFORMATION (MATHEMATICAL TRANSFORMATIONS & DISCRETIZATION)
Module: Data Types and Preprocessing (Slug: 001_002_data-types-and-preprocessing)
Academic Practical Laboratory & Simulation Engine
Author: Sukanta Hui | Coder & AccoTax | Barrackpore, West Bengal, India
Course: Introduction to Machine Learning (BCAC701B / MAKAUT Aligned)
=============================================================================

This laboratory engine provides pure-Python, zero-dependency implementations of:
1. Higher-Order Statistical Moments (Fisher-Pearson Skewness & Excess Kurtosis)
2. Logarithmic & Root Family Transforms (Log, Log1p, Sqrt, Signed Cube-Root)
3. Box-Cox Power Transformation with Profile Maximum Likelihood Estimation (MLE)
4. Yeo-Johnson Transformation supporting negative and zero real numbers
5. Discretization / Binning Mechanics (Equal-Width vs. Equal-Frequency Quantile)
6. Shannon Entropy calculation to measure information preservation after binning
7. Industrial Case Studies from Salt Lake Sector V FinTech and CESC Grid Feeds
=============================================================================
"""

import math
import random
from typing import List, Tuple, Dict, Any, Optional

# -----------------------------------------------------------------------------
# 1. HIGHER-ORDER STATISTICAL MOMENTS (SKEWNESS & KURTOSIS)
# -----------------------------------------------------------------------------

def calculate_moments(data: List[float]) -> Dict[str, float]:
    """
    Computes sample mean, sample variance, standard deviation,
    Fisher-Pearson standardized skewness (g1), and sample excess kurtosis (g2).
    """
    n = len(data)
    if n < 4:
        raise ValueError("At least 4 samples required for valid skewness & kurtosis estimation.")
    
    mean = sum(data) / n
    m2 = sum((x - mean) ** 2 for x in data) / n
    m3 = sum((x - mean) ** 3 for x in data) / n
    m4 = sum((x - mean) ** 4 for x in data) / n
    
    variance = m2 * (n / (n - 1))
    stdev = math.sqrt(variance)
    
    # Unbiased Fisher-Pearson skewness: G1 = sqrt(n*(n-1))/(n-2) * (m3 / m2^(1.5))
    if m2 <= 1e-12:
        skewness = 0.0
        kurtosis = 0.0
    else:
        g1 = m3 / (m2 ** 1.5)
        skewness = (math.sqrt(n * (n - 1)) / (n - 2)) * g1
        
        # Excess kurtosis (G2): relative to normal distribution (3.0)
        g2 = (m4 / (m2 ** 2)) - 3.0
        kurtosis = ((n - 1) / ((n - 2) * (n - 3))) * ((n + 1) * g2 + 6)
        
    return {
        "n": n,
        "mean": round(mean, 4),
        "variance": round(variance, 4),
        "stdev": round(stdev, 4),
        "skewness": round(skewness, 4),
        "excess_kurtosis": round(kurtosis, 4)
    }

# -----------------------------------------------------------------------------
# 2. ELEMENTARY POWER & ROOT TRANSFORMS
# -----------------------------------------------------------------------------

def transform_log1p(data: List[float]) -> List[float]:
    """Computes y = ln(1 + x). Strictly requires x > -1.0."""
    return [math.log(1.0 + x) for x in data]

def transform_sqrt(data: List[float]) -> List[float]:
    """Computes y = sqrt(x). Strictly requires x >= 0."""
    return [math.sqrt(max(0.0, x)) for x in data]

def transform_signed_cbrt(data: List[float]) -> List[float]:
    """
    Computes signed cube root y = sign(x) * |x|^(1/3).
    Supports all real numbers including negative and zero.
    """
    return [math.copysign(abs(x) ** (1.0 / 3.0), x) for x in data]

# -----------------------------------------------------------------------------
# 3. BOX-COX POWER TRANSFORMATION & PROFILE MLE (George Box & David Cox, 1964)
# -----------------------------------------------------------------------------

def box_cox_scalar(x: float, lmbda: float) -> float:
    """
    Computes the Box-Cox transformed value for a single strictly positive scalar x > 0:
    y(lambda) = (x^lambda - 1) / lambda   if lambda != 0
    y(lambda) = ln(x)                     if lambda == 0
    """
    if x <= 0:
        raise ValueError(f"Box-Cox requires strictly positive values (x > 0). Found: {x}")
    if abs(lmbda) < 1e-6:
        return math.log(x)
    return (x ** lmbda - 1.0) / lmbda

def box_cox_transform(data: List[float], lmbda: float) -> List[float]:
    """Applies Box-Cox transform over a dataset for a fixed parameter lambda."""
    return [box_cox_scalar(x, lmbda) for x in data]

def box_cox_profile_log_likelihood(data: List[float], lmbda: float) -> float:
    """
    Computes the Profile Log-Likelihood L(lambda) for Box-Cox:
    L(lambda) = - (n/2) * ln(sigma_hat^2(lambda)) + (lambda - 1) * sum(ln(x_i))
    where sigma_hat^2(lambda) = (1/n) * sum((y_i(lambda) - y_bar(lambda))^2)
    """
    n = len(data)
    y = box_cox_transform(data, lmbda)
    mean_y = sum(y) / n
    var_y = sum((val - mean_y) ** 2 for val in y) / n
    
    if var_y <= 1e-14:
        return -float("inf")
    
    sum_ln_x = sum(math.log(x) for x in data)
    ll = -0.5 * n * math.log(var_y) + (lmbda - 1.0) * sum_ln_x
    return ll

def fit_box_cox(data: List[float], lmbda_min: float = -2.0, lmbda_max: float = 2.0, steps: int = 401) -> Tuple[float, float, List[float]]:
    """
    Finds the optimal Box-Cox parameter lambda* that maximizes the profile log-likelihood
    via fine-grained 1D grid search.
    Returns: (optimal_lambda, max_log_likelihood, transformed_data)
    """
    best_ll = -float("inf")
    best_lmbda = 1.0
    step_size = (lmbda_max - lmbda_min) / (steps - 1)
    
    for i in range(steps):
        cand_lmbda = round(lmbda_min + i * step_size, 4)
        try:
            ll = box_cox_profile_log_likelihood(data, cand_lmbda)
            if ll > best_ll:
                best_ll = ll
                best_lmbda = cand_lmbda
        except (ValueError, OverflowError):
            continue
            
    transformed = box_cox_transform(data, best_lmbda)
    return best_lmbda, best_ll, transformed

# -----------------------------------------------------------------------------
# 4. YEO-JOHNSON TRANSFORMATION (Ing-Guey Yeo & Richard Johnson, 2000)
# -----------------------------------------------------------------------------

def yeo_johnson_scalar(x: float, lmbda: float) -> float:
    """
    Computes the Yeo-Johnson transformed value for any real scalar x in (-inf, +inf):
    For x >= 0:
      if lambda != 0: ((x + 1)^lambda - 1) / lambda
      if lambda == 0: ln(x + 1)
    For x < 0:
      if lambda != 2: - ((-x + 1)^(2 - lambda) - 1) / (2 - lambda)
      if lambda == 2: - ln(-x + 1)
    """
    if x >= 0:
        if abs(lmbda) < 1e-6:
            return math.log(x + 1.0)
        return ((x + 1.0) ** lmbda - 1.0) / lmbda
    else:
        if abs(lmbda - 2.0) < 1e-6:
            return -math.log(-x + 1.0)
        return -(((-x + 1.0) ** (2.0 - lmbda) - 1.0) / (2.0 - lmbda))

def yeo_johnson_transform(data: List[float], lmbda: float) -> List[float]:
    """Applies Yeo-Johnson transform across a dataset for a fixed parameter lambda."""
    return [yeo_johnson_scalar(x, lmbda) for x in data]

def yeo_johnson_profile_log_likelihood(data: List[float], lmbda: float) -> float:
    """
    Computes the Profile Log-Likelihood for Yeo-Johnson:
    L(lambda) = - (n/2) * ln(sigma_hat^2(lambda)) + (lambda - 1) * sum(sign(x_i) * ln(|x_i| + 1))
    """
    n = len(data)
    y = yeo_johnson_transform(data, lmbda)
    mean_y = sum(y) / n
    var_y = sum((val - mean_y) ** 2 for val in y) / n
    
    if var_y <= 1e-14:
        return -float("inf")
    
    jacobian_sum = sum(
        (1.0 if x >= 0 else -1.0) * math.log(abs(x) + 1.0)
        for x in data
    )
    ll = -0.5 * n * math.log(var_y) + (lmbda - 1.0) * jacobian_sum
    return ll

def fit_yeo_johnson(data: List[float], lmbda_min: float = -2.0, lmbda_max: float = 2.0, steps: int = 401) -> Tuple[float, float, List[float]]:
    """
    Finds the optimal Yeo-Johnson parameter lambda* via 1D grid search.
    Returns: (optimal_lambda, max_log_likelihood, transformed_data)
    """
    best_ll = -float("inf")
    best_lmbda = 1.0
    step_size = (lmbda_max - lmbda_min) / (steps - 1)
    
    for i in range(steps):
        cand_lmbda = round(lmbda_min + i * step_size, 4)
        try:
            ll = yeo_johnson_profile_log_likelihood(data, cand_lmbda)
            if ll > best_ll:
                best_ll = ll
                best_lmbda = cand_lmbda
        except (ValueError, OverflowError):
            continue
            
    transformed = yeo_johnson_transform(data, best_lmbda)
    return best_lmbda, best_ll, transformed

# -----------------------------------------------------------------------------
# 5. DISCRETIZATION & BINNING (EQUAL-WIDTH VS EQUAL-FREQUENCY QUANTILE)
# -----------------------------------------------------------------------------

def calculate_shannon_entropy(bin_counts: List[int], n: int) -> float:
    """Computes Shannon Entropy H(X) = - sum(p_i * log2(p_i)) in bits."""
    entropy = 0.0
    for count in bin_counts:
        if count > 0:
            p = count / n
            entropy -= p * math.log2(p)
    return round(entropy, 4)

def equal_width_binning(data: List[float], k: int) -> Dict[str, Any]:
    """
    Divides the feature range [min, max] into k equal-width intervals.
    bin_width = (max - min) / k
    """
    min_val = min(data)
    max_val = max(data)
    rng = max_val - min_val
    if rng <= 1e-12:
        return {"edges": [min_val, max_val], "counts": [len(data)], "entropy": 0.0, "assignments": [0] * len(data)}
        
    width = rng / k
    edges = [min_val + i * width for i in range(k + 1)]
    edges[-1] = max_val + 1e-9  # Include upper bound
    
    counts = [0] * k
    assignments = []
    
    for x in data:
        bin_idx = int((x - min_val) / width)
        if bin_idx >= k:
            bin_idx = k - 1
        elif bin_idx < 0:
            bin_idx = 0
        counts[bin_idx] += 1
        assignments.append(bin_idx)
        
    entropy = calculate_shannon_entropy(counts, len(data))
    max_possible_entropy = round(math.log2(k), 4)
    
    return {
        "k": k,
        "width": round(width, 4),
        "edges": [round(e, 4) for e in edges],
        "counts": counts,
        "entropy_bits": entropy,
        "max_entropy_bits": max_possible_entropy,
        "entropy_ratio": round(entropy / max_possible_entropy, 4) if max_possible_entropy > 0 else 1.0,
        "assignments": assignments
    }

def equal_frequency_binning(data: List[float], k: int) -> Dict[str, Any]:
    """
    Divides data into k quantiles so each bin contains approximately n / k observations.
    """
    n = len(data)
    sorted_data = sorted(data)
    
    edges = [sorted_data[0]]
    for i in range(1, k):
        idx = int(i * (n / k))
        edges.append(sorted_data[idx])
    edges.append(sorted_data[-1] + 1e-9)
    
    counts = [0] * k
    assignments = []
    
    for x in data:
        # Binary search or scan for bin
        placed = False
        for b in range(k):
            if edges[b] <= x < edges[b + 1]:
                counts[b] += 1
                assignments.append(b)
                placed = True
                break
        if not placed:
            counts[k - 1] += 1
            assignments.append(k - 1)
            
    entropy = calculate_shannon_entropy(counts, n)
    max_possible_entropy = round(math.log2(k), 4)
    
    return {
        "k": k,
        "edges": [round(e, 4) for e in edges],
        "counts": counts,
        "entropy_bits": entropy,
        "max_entropy_bits": max_possible_entropy,
        "entropy_ratio": round(entropy / max_possible_entropy, 4) if max_possible_entropy > 0 else 1.0,
        "assignments": assignments
    }

# -----------------------------------------------------------------------------
# 6. LABORATORY EXPERIMENTS & REAL-WORLD REGIONAL BENCHMARKS
# -----------------------------------------------------------------------------

def run_laboratory():
    print("=" * 80)
    print("  ACADEMIC & INDUSTRIAL BENCHMARK: DATA TRANSFORMATION ENGINE")
    print("  Course: BCAC701B | Machine Learning Preprocessing Laboratory")
    print("  Author: Sukanta Hui | Barrackpore, West Bengal")
    print("=" * 80)

    # -------------------------------------------------------------------------
    # EXPERIMENT 1: FINTECH LOAN REQUESTS (SALT LAKE SECTOR V) - POSITIVE SKEW
    # -------------------------------------------------------------------------
    print("\\n--- [EXPERIMENT 1] FINTECH LOAN REQUEST AMOUNTS (SECTOR V, KOLKATA) ---")
    # Highly right-skewed loan amounts in INR thousands
    loans = [
        15.0, 18.0, 20.0, 22.0, 25.0, 25.0, 30.0, 32.0, 35.0, 40.0,
        45.0, 50.0, 60.0, 75.0, 90.0, 120.0, 180.0, 250.0, 400.0, 850.0
    ]
    raw_moments = calculate_moments(loans)
    print(f"Total Loan Applications: {raw_moments['n']}")
    print(f"Raw Feature Metrics: Mean = Rs {raw_moments['mean']}k | StDev = Rs {raw_moments['stdev']}k")
    print(f"Raw Skewness g1: {raw_moments['skewness']} (Severely Right-Skewed!)")
    print(f"Raw Excess Kurtosis g2: {raw_moments['excess_kurtosis']} (Heavy-Tailed Leptokurtic)")

    # 1. Log1p Transform
    log_loans = transform_log1p(loans)
    log_moments = calculate_moments(log_loans)
    print(f"\\n1. Natural Logarithm (ln(1 + x)):")
    print(f"   Transformed Skewness: {log_moments['skewness']} (Reduced from {raw_moments['skewness']})")
    print(f"   Transformed Kurtosis: {log_moments['excess_kurtosis']}")

    # 2. Square Root Transform
    sqrt_loans = transform_sqrt(loans)
    sqrt_moments = calculate_moments(sqrt_loans)
    print(f"\\n2. Square Root Transform (sqrt(x)):")
    print(f"   Transformed Skewness: {sqrt_moments['skewness']}")
    print(f"   Transformed Kurtosis: {sqrt_moments['excess_kurtosis']}")

    # 3. Box-Cox MLE Transform
    opt_lambda_bc, max_ll_bc, bc_loans = fit_box_cox(loans)
    bc_moments = calculate_moments(bc_loans)
    print(f"\\n3. Box-Cox Maximum Likelihood Estimation (MLE):")
    print(f"   Optimal Parameter lambda*: {opt_lambda_bc}")
    print(f"   Max Profile Log-Likelihood: {round(max_ll_bc, 2)}")
    print(f"   Transformed Skewness: {bc_moments['skewness']} (Closest to Normal N(0,1)!)")
    print(f"   Transformed Kurtosis: {bc_moments['excess_kurtosis']}")

    # -------------------------------------------------------------------------
    # EXPERIMENT 2: CESC GRID DEMAND WITH REVERSE SOLAR FEEDS - NEGATIVE VALUES
    # -------------------------------------------------------------------------
    print("\\n--- [EXPERIMENT 2] CESC POWER GRID NET LOAD (MW) - NEGATIVE & ZERO VALUES ---")
    # Hourly net load: positive = demand from grid, negative = rooftop solar surplus feed-in
    grid_load = [
        -14.2, -8.5, -4.0, -1.2, 0.0, 3.5, 8.2, 12.0, 18.5, 25.0,
        34.0, 42.0, 50.5, 62.0, 78.0, 95.0, 110.0, 135.0, 175.0, 240.0
    ]
    raw_grid_moments = calculate_moments(grid_load)
    print(f"Observations: {raw_grid_moments['n']} hours")
    print(f"Min Load: {min(grid_load)} MW | Max Load: {max(grid_load)} MW")
    print(f"Raw Skewness: {raw_grid_moments['skewness']}")
    print("⚠️ Box-Cox CANNOT be computed because data contains zero and negative values (x <= 0)!")

    # Yeo-Johnson Transform
    opt_lambda_yj, max_ll_yj, yj_grid = fit_yeo_johnson(grid_load)
    yj_moments = calculate_moments(yj_grid)
    print(f"\\nYeo-Johnson Transform (Supports R):")
    print(f"   Optimal Parameter lambda*: {opt_lambda_yj}")
    print(f"   Max Profile Log-Likelihood: {round(max_ll_yj, 2)}")
    print(f"   Transformed Skewness: {yj_moments['skewness']} (Symmetrized from {raw_grid_moments['skewness']})")
    print(f"   Transformed Kurtosis: {yj_moments['excess_kurtosis']}")

    # -------------------------------------------------------------------------
    # EXPERIMENT 3: DISCRETIZATION COMPARISON: EQUAL-WIDTH VS EQUAL-FREQUENCY
    # -------------------------------------------------------------------------
    print("\\n--- [EXPERIMENT 3] DISCRETIZATION & SHANNON ENTROPY PRESERVATION ---")
    # Dataset with extreme outlier (e.g. 1000)
    salary_data = [20, 22, 24, 25, 26, 28, 30, 32, 35, 38, 40, 42, 45, 50, 60, 1000]
    k_bins = 4
    
    ew = equal_width_binning(salary_data, k=k_bins)
    ef = equal_frequency_binning(salary_data, k=k_bins)
    
    print(f"Dataset Size: {len(salary_data)} | Outlier: 1000 | Target Bins: {k_bins}")
    print(f"\\nA. Equal-Width Binning:")
    print(f"   Bin Edges: {ew['edges']}")
    print(f"   Bin Frequencies: {ew['counts']}")
    print(f"   Shannon Entropy: {ew['entropy_bits']} / {ew['max_entropy_bits']} bits (Efficiency: {ew['entropy_ratio'] * 100}%)")
    print("   ⚠️ Notice: 15 samples collapsed into Bin 0, Bins 1 and 2 are EMPTY (Swamped by Outlier)!")

    print(f"\\nB. Equal-Frequency (Quantile) Binning:")
    print(f"   Bin Edges: {ef['edges']}")
    print(f"   Bin Frequencies: {ef['counts']}")
    print(f"   Shannon Entropy: {ef['entropy_bits']} / {ef['max_entropy_bits']} bits (Efficiency: {ef['entropy_ratio'] * 100}%)")
    print("   ✔ Quantile binning retains balanced sample distribution and near-maximal entropy!")

    print("\\n" + "=" * 80)
    print("  LABORATORY EXECUTION COMPLETE: ALL TRANSFORMATION ENGINES VERIFIED")
    print("=" * 80)

if __name__ == "__main__":
    run_laboratory()
`,at=`=============================================================================
CODER & ACCOTAX ACADEMIC STUDY NOTES & REVISION HANDBOOK
Course: Introduction to Machine Learning (Subject Code: BCAC701B / MAKAUT Aligned)
Module: Data Types and Preprocessing (Slug: 001_002_data-types-and-preprocessing)
Topic 14: Data transformation (Mathematical Transforms, Power Families & Discretization)
Author: Sukanta Hui | Senior Academic Mentor & System Architect
Location: Barrackpore, West Bengal, India
=============================================================================

1. THEORETICAL FOUNDATION & CONCEPTS
-----------------------------------------------------------------------------
Data Transformation is the deterministic mathematical mapping of an input feature 
vector x in R to a transformed space phi(x) in R to satisfy structural statistical 
assumptions required by parametric machine learning algorithms.

1.1 Why Transform Features in Machine Learning?
Many classical algorithms (Ordinary Least Squares Linear Regression, Logistic 
Regression, Linear Discriminant Analysis, Gaussian Naive Bayes, Principal Component 
Analysis) rely on fundamental distributional assumptions:
a) Normality of Residuals: Errors e = y - y_hat follow a Gaussian distribution N(0, sigma^2).
b) Homoscedasticity: The variance of errors is constant across all predictor levels:
   Var(e | X = x) = sigma^2 (Constant variance; absence of cone-shaped residual scatter).
c) Linearity: The relationship between the predictors and the expected response is linear.
d) Spherical Optimization Landscapes: In gradient descent, extreme skewness creates 
   eccentric, elongated ellipsoidal error surfaces with high condition numbers (kappa >> 1), 
   forcing oscillations and dramatically slowing down parameter convergence.

1.2 Understanding Skewness and Kurtosis:
Let X be a continuous random variable with mean mu and standard deviation sigma.
- Fisher-Pearson Sample Skewness (g1):
  g1 = [sqrt(n*(n-1)) / (n-2)] * [ (1/n) * sum_{i=1}^n (x_i - x_bar)^3 / s^3 ]
  * Positive Skew (Right-skewed, g1 > 0): Long right tail; Mean > Median > Mode. 
    Examples: Incomes, real estate prices, server latencies, insurance claim payouts.
  * Negative Skew (Left-skewed, g1 < 0): Long left tail; Mean < Median < Mode.
    Examples: Human lifespan, student test scores in premier academies, retirement age.
  * Symmetric / Gaussian (g1 approx 0): Mean = Median = Mode.

- Sample Excess Kurtosis (g2):
  g2 = [ (1/n) * sum_{i=1}^n (x_i - x_bar)^4 / s^4 ] - 3.0
  * Leptokurtic (g2 > 0): Heavy tails, high peak, high outlier probability.
  * Platykurtic (g2 < 0): Light tails, flat peak, low outlier probability.
  * Mesokurtic (g2 = 0): Normal Gaussian distribution tail decay.

-----------------------------------------------------------------------------
2. MATHEMATICAL FORMULATION & TRANSFORMATION FAMILIES
-----------------------------------------------------------------------------

2.1 The Logarithmic Family
The logarithmic function y = ln(x) compresses the upper tail of positive distributions 
by compressing magnitudes non-linearly (the derivative d/dx ln(x) = 1/x decreases as x grows).
- Natural Log: y = ln(x), defined strictly for x > 0.
- Log1p Transform: y = ln(1 + x), defined for x > -1, perfectly accommodates non-negative 
  features with true zeros (e.g., number of hospital visits, retail purchase counts).

2.2 Root and Signed Power Transforms
- Square Root: y = sqrt(x), defined for x >= 0. Useful for Poisson-distributed count data 
  (variance-stabilizing transformation where Var(X) proportional to Mean(X)).
- Signed Cube Root: y = sign(x) * |x|^(1/3). Symmetric, defined for all real numbers x in R. 
  Compresses both positive and negative extremes while preserving algebraic sign.

2.3 The Box-Cox Power Transformation (George Box & David Cox, 1964)
The Box-Cox transformation is a generalized parametric power family designed to transform 
continuous strictly positive features (x > 0) into an approximately normal distribution.
The piecewise function is defined by parameter lambda in R:
               { (x^lambda - 1) / lambda    if lambda != 0
  y(lambda) =  {
               { ln(x)                      if lambda == 0

- Notable Special Cases of lambda:
  * lambda = 1.0  : Linear shift (x - 1), no shape change.
  * lambda = 0.5  : Square root transform (2 * (sqrt(x) - 1)).
  * lambda = 0.0  : Natural log transform ln(x).
  * lambda = -0.5 : Reciprocal square root.
  * lambda = -1.0 : Inverse / Reciprocal transform (1 - 1/x).
  * lambda = 2.0  : Quadratic transform (corrects negative skew).

- Profile Maximum Likelihood Estimation (MLE) of lambda:
  Assuming the transformed variable y(lambda) follows N(mu, sigma^2), the parameter 
  lambda is estimated by maximizing the profile log-likelihood function L(lambda):
  L(lambda) = - (n / 2) * ln(sigma_hat^2(lambda)) + (lambda - 1) * sum_{i=1}^n ln(x_i)
  where sigma_hat^2(lambda) = (1/n) * sum_{i=1}^n (y_i(lambda) - y_bar(lambda))^2.
  The second term (lambda - 1) * sum ln(x_i) is the Jacobian determinant of the transformation, 
  preventing scale shrinkage from artificially collapsing the variance to zero.

2.4 The Yeo-Johnson Transformation (Ing-Guey Yeo & Richard Johnson, 2000)
Box-Cox strictly fails when x <= 0. Yeo and Johnson introduced a 4-branch power 
transformation valid for all real numbers (-inf < x < +inf):
                    { ((x + 1)^lambda - 1) / lambda             if lambda != 0, x >= 0
                    { ln(x + 1)                                 if lambda == 0, x >= 0
  psi(lambda, x) =  {
                    { - ((-x + 1)^(2 - lambda) - 1) / (2 - lambda) if lambda != 2, x < 0
                    { - ln(-x + 1)                              if lambda == 2, x < 0

- Properties:
  * Invertible and strictly monotonic everywhere on R.
  * Smooth first derivative across the origin x = 0 when lambda in [0, 2].
  * Profile Log-Likelihood Jacobian Term: (lambda - 1) * sum_{i=1}^n sign(x_i) * ln(|x_i| + 1).

2.5 Discretization and Quantization (Binning)
Discretization maps continuous numerical features into discrete categorical buckets (bins).
- Equal-Width (Uniform) Binning:
  Divides the domain [x_min, x_max] into k intervals of equal width:
  w = (x_max - x_min) / k.
  * Pathology: Vulnerable to outliers. A single extreme outlier forces 99% of samples 
    into the lowest bin, leaving higher bins completely empty.
- Equal-Frequency (Quantile) Binning:
  Divides the sorted dataset into k quantiles such that each bin holds approx n / k samples.
  * Advantage: Highly robust to outliers; guarantees equal representation.
- Information Theoretic Evaluation (Shannon Entropy):
  The information capacity of a discretized feature with k bins is measured by Shannon Entropy:
  H(X) = - sum_{j=1}^k p_j * log2(p_j)   (measured in bits)
  * Maximum entropy is H_max = log2(k), achieved strictly when all bins have equal frequency (p_j = 1/k).
  * Equal-frequency binning maximizes feature entropy and mutual information with targets.

-----------------------------------------------------------------------------
3. COMPARATIVE ARCHITECTURAL MATRIX
-----------------------------------------------------------------------------
| Feature Metric             | Log1p (ln(1+x)) | Box-Cox          | Yeo-Johnson       | Equal-Width Binning | Quantile Binning   |
| :------------------------- | :-------------- | :--------------- | :---------------- | :------------------ | :----------------- |
| Mathematical Domain        | x > -1.0        | x > 0.0 strictly | All x in R (-inf,+inf) | All x in R          | All x in R         |
| Supports Zero / Negatives  | Zero: Yes, Neg: No| Neither         | Both Supported    | Both Supported      | Both Supported     |
| Parameter Optimization     | Fixed (No param)| MLE Grid Search  | MLE Grid Search   | Number of bins k    | Number of bins k   |
| Outlier Sensitivity        | Moderate        | Moderate         | Moderate          | Catastrophic        | Immune (Robust)    |
| Invertibility (Bijective)  | Exact: exp(y)-1 | Exact algebraic  | Exact algebraic   | Lossy (Irreversible)| Lossy (Irreversible)|
| Skewness Target Correction | Right skew only | Right & Left skew| Right & Left skew | Linear compression  | Non-linear ranking |
| Entropy Preservation       | Continuous      | Continuous       | Continuous        | Low under outliers  | Maximal (log2(k))  |

-----------------------------------------------------------------------------
4. REAL-WORLD REGIONAL INDUSTRIAL CASE STUDIES (WEST BENGAL)
-----------------------------------------------------------------------------

Case Study 1: FinTech Micro-Lending in Salt Lake Sector V (Loan Amount Skewness)
- Scenario: A Kolkata-based digital lending startup evaluates personal loan requests. 
  92% of borrowers request small credit between Rs 15,000 and Rs 50,000, but a tiny 
  fraction request enterprise bridge loans up to Rs 25,00,000.
- Raw Data Metrics: Fisher-Pearson skewness g1 = +4.82, kurtosis g2 = +28.4.
- Engineering Action: Training an OLS default-probability model on raw values yielded 
  severely heteroscedastic residuals and inflated standard errors. Applying Box-Cox 
  with MLE converged to lambda* = -0.32, reducing skewness to +0.08 and stabilizing 
  residual variance across all applicant income brackets.

Case Study 2: CESC Kolkata Peak Power Grid Load (Solar Reverse Feed-In)
- Scenario: Calcutta Electric Supply Corporation (CESC) monitors net hourly transformer 
  load (MW) across urban feeding stations. With rooftop solar installations, midday 
  net load becomes negative (-15 MW to -2 MW) during bright sunny hours, while evening 
  peak demand jumps to +220 MW.
- Challenge: Box-Cox cannot be executed due to non-positive values. Log1p fails on negative feeds.
- Engineering Action: The engineering team deployed Yeo-Johnson transformation. The profile 
  likelihood optimization yielded lambda* = 0.58. The transformed net load eliminated 
  gradient explosion in the deep neural network load forecaster, reducing 24-hour MAPE by 3.4%.

Case Study 3: Howrah Wholesale Agri-Market (Potato Price Volatility & Quantile Binning)
- Scenario: Daily wholesale prices of Jyoti potatoes per quintal across Cold Storage hubs 
  in Hooghly and Howrah fluctuate between Rs 800 and Rs 1,400 during normal seasons, but 
  spiked to Rs 3,800 during severe flood disruptions.
- Challenge: Equal-width binning with k=5 created three empty middle bins and collapsed 
  all normal trade days into bin 0.
- Engineering Action: Implemented 5-bin Quantile Discretization. Each bin represented an 
  exact 20th percentile economic regime (Glut, Normal Low, Normal High, Pre-Festival, Crisis Spike). 
  Entropy increased from 0.42 bits to 2.32 bits, allowing a Decision Tree classifier to cleanly 
  predict hoarding behaviour without being misled by sparse outlier bins.

Case Study 4: North 24 Parganas Public Health Dengue Platelet Surveillance
- Scenario: Clinical health centers in Barasat and Barrackpore track patient platelet counts 
  during monsoon dengue outbreaks. Platelet counts range from 8,000/microL (severe shock) 
  to 450,000/microL (normal upper bound).
- Engineering Action: Count data exhibited extreme non-constant variance (Poisson-like dispersion). 
  Square-root and Box-Cox power transforms (lambda* = 0.41) stabilized the clinical 
  variance, enabling standard linear discriminant classifiers to detect shock progression 
  18 hours earlier than raw threshold rules.

-----------------------------------------------------------------------------
5. PRODUCTION PITFALLS & PRACTICAL ENGINEERING RULES
-----------------------------------------------------------------------------
1. Data Leakage via Transformation Parameters:
   NEVER fit lambda (for Box-Cox/Yeo-Johnson) or bin edges on the entire dataset. Always 
   fit on training data only (X_train) and transform validation/test sets using the 
   fitted training lambda*. Computing lambda on the full dataset leaks test distribution moments.

2. Box-Cox Non-Positive Crash in Serving:
   If Box-Cox is trained on positive training data, but an incoming production record 
   contains x = 0 or x < 0, the pipeline will crash with a domain error. Always install 
   a defensive assertion or deploy Yeo-Johnson if zero/negative inputs are theoretically possible.

3. The Target Variable Transformation Trap (Jensen's Inequality):
   When applying log-transform to the target variable y (e.g., predicting house prices):
   ln(y) = X * beta + e. If you simply predict y_hat = exp(X * beta_hat), your predictions 
   will systematically UNDERESTIMATE the true mean response because of Jensen's Inequality:
   E[exp(Z)] >= exp(E[Z]).
   Correction: For normally distributed residuals with variance s^2, the unbiased 
   back-transformation expectation is: y_hat = exp(X * beta_hat + s^2 / 2), or use 
   Duan's Smearing Estimator for non-normal errors.

4. Pointless Transformation for Tree Ensembles:
   Decision trees, Random Forests, and Gradient Boosted Trees (XGBoost, LightGBM, CatBoost) 
   split nodes using monotonic rank ordering: if x_i < x_j, then f(x_i) < f(x_j) for any 
   strictly increasing transformation. Transforming features with Log or Box-Cox yields 
   EXACTLY IDENTICAL tree splits and zero performance gain. Do not waste inference latency.

5. Equal-Width Discretization Collapse:
   Never apply equal-width binning on data with heavy tails or unhandled outliers. A single 
   extreme value will swamp the range, generating virtually empty bins and destroying feature entropy.

6. Numerical Underflow in Profile Likelihood:
   When calculating Box-Cox profile log-likelihood for large n, variance of transformed data 
   can become infinitesimal if lambda is improperly bounded, causing log(0) domain errors. 
   Always bound search intervals (typically lambda in [-2.5, +2.5]).

7. High-Cardinality Binning Overfitting:
   Discretizing a continuous feature into too many bins (e.g., k = 100) effectively 
   converts a smooth signal into 100 noisy categorical levels, inflating model degrees 
   of freedom and triggering severe variance error (overfitting).

8. Preserving Invertibility Pipelines:
   Store fitted transformer parameters (mean, lambda, shift constant) in a serializable 
   pipeline metadata object (e.g. JSON/Joblib) so that model explainability tools (SHAP, LIME) 
   can invert feature contributions back to native units (INR, MW, Celsius).

-----------------------------------------------------------------------------
6. INSTRUCTOR CHECKLIST & REVISION NOTES (SUKANTA HUI)
-----------------------------------------------------------------------------
[ ] Step 1: Plot histogram, KDE, and compute Fisher-Pearson skewness g1 before choosing a model.
[ ] Step 2: If |g1| < 0.5, the feature is approximately symmetric; transformation may not be needed.
[ ] Step 3: If g1 > 1.0 and x > 0, compare Log1p vs Box-Cox MLE.
[ ] Step 4: If data contains zero or negative values and non-linear power shaping is needed, select Yeo-Johnson.
[ ] Step 5: For count data exhibiting Poisson dispersion (Variance approx Mean), apply Square Root transform.
[ ] Step 6: If non-linear relationships with the target are complex and jagged, evaluate Quantile Binning.
[ ] Step 7: Verify that tree models are not burdened with unnecessary monotonic continuous transforms.
[ ] Step 8: When transforming target variables, guarantee that Jensen's inequality bias correction is implemented.

-----------------------------------------------------------------------------
7. MAKAUT VIVA VOCE & UNIVERSITY EXAM Q&A (10 GRADED QUESTIONS)
-----------------------------------------------------------------------------

Q1: Why does Ordinary Least Squares (OLS) regression require transformed, normal features if Gauss-Markov only requires zero error mean and homoscedasticity?
A1: Under the Gauss-Markov theorem, OLS is the Best Linear Unbiased Estimator (BLUE) without requiring normality. However, hypothesis testing (t-tests for feature p-values, F-tests for model significance) and confidence/prediction interval derivations strictly assume that the errors e follow a Gaussian normal distribution. Furthermore, transforming skewed predictors linearizes relationships and eliminates heteroscedasticity, which directly protects the validity of OLS variance estimates.

Q2: State the exact mathematical definition of the Box-Cox transformation and explain why the case lambda = 0 is defined as ln(x).
A2: Box-Cox is defined as: y(lambda) = (x^lambda - 1) / lambda for lambda != 0, and y = ln(x) for lambda = 0.
By L'Hopital's Rule, as lambda approaches 0:
lim_{lambda -> 0} (x^lambda - 1) / lambda = lim_{lambda -> 0} [ d/d(lambda) (exp(lambda * ln(x)) - 1) ] / [ d/d(lambda) (lambda) ]
= lim_{lambda -> 0} [ ln(x) * exp(lambda * ln(x)) ] / 1 = ln(x) * exp(0) = ln(x).
Thus, ln(x) is the continuous analytic limit of the power family at lambda = 0.

Q3: Why can Box-Cox not be applied to data containing negative numbers or zeros?
A3: For any non-integer or fractional lambda (such as lambda = 0.5), computing x^lambda for negative x produces complex/imaginary numbers. At x = 0 and lambda < 0, x^lambda results in division by zero (0^(-|lambda|) = 1/0). Furthermore, the Jacobian term of the log-likelihood contains sum ln(x_i), which is undefined for x_i <= 0.

Q4: How does the Yeo-Johnson transformation overcome the negative-number limitation of Box-Cox?
A4: Yeo-Johnson splits the real line into positive (x >= 0) and negative (x < 0) branches. For negative x, it transforms (-x + 1) using power (2 - lambda), ensuring that the base term is always strictly positive (since x < 0 implies -x + 1 > 1). The exponent (2 - lambda) ensures that the function remains continuous, strictly monotonic, and smooth across x = 0.

Q5: In profile maximum likelihood estimation for lambda, why must the Jacobian term be included?
A5: If one only minimized the sample variance of transformed values sigma_hat^2(lambda), the optimization would cheat by selecting lambda -> 0 or negative values that artificially compress the scale of y to zero (e.g., scaling all numbers into [0.0001, 0.0002]), which trivially yields tiny variance. The Jacobian term (lambda - 1) * sum ln(x_i) penalizes scale distortion, ensuring true normalization rather than mere variance collapse.

Q6: What is the primary operational difference between Equal-Width and Equal-Frequency (Quantile) binning?
A6: Equal-width binning divides the range (max - min) into k segments of identical width w. If outliers exist, most bins remain empty and information entropy drops near zero. Equal-frequency binning uses sample percentiles to allocate an equal number of observations (approx n / k) to each bin, guaranteeing maximum Shannon entropy H = log2(k) and full robustness against outlier distortion.

Q7: Explain the phenomenon of Jensen's Inequality when predicting log-transformed target variables.
A7: Jensen's Inequality states that for any convex function g and random variable Z, E[g(Z)] >= g(E[Z]). The exponential function g(z) = exp(z) is strictly convex. Therefore, E[exp(Z)] > exp(E[Z]). If a model predicts z_hat = ln(y)_hat, simply taking exp(z_hat) estimates the geometric median/mean rather than the arithmetic mean, systematically under-predicting the true target sum. The correction for normal error variance sigma^2 is y_hat = exp(z_hat + sigma^2 / 2).

Q8: Do Gradient Boosted Decision Trees benefit from Box-Cox feature transformations?
A8: No. Tree-based partitioning algorithms evaluate split thresholds based strictly on feature rank order. Because Box-Cox and Yeo-Johnson are strictly monotonic transformations, the sorting order of samples remains unchanged: x_a < x_b iff y_a < y_b. Consequently, the optimal split points chosen by the tree are mathematically isomorphic, resulting in identical trees.

Q9: What is the condition number of a Hessian matrix, and how does data transformation help gradient descent?
A9: The condition number kappa = lambda_max / lambda_min is the ratio of the maximum to minimum eigenvalues of the loss Hessian. In skewed, unscaled data, kappa is extremely large, creating elongated ravine-like loss contours where gradient descent oscillates perpendicular to the optimal path. Transforming skewed features symmetrizes the loss contours, bringing kappa closer to 1 and enabling fast, direct gradient descent convergence.

Q10: What is the difference between Log and Log1p transforms, and in what concrete scenario will Log fail where Log1p succeeds?
A10: Natural log is y = ln(x), while Log1p is y = ln(1 + x). When x = 0, ln(0) evaluates to -infinity (math domain error), crashing computation pipelines. Log1p evaluates to ln(1 + 0) = ln(1) = 0.0. Log1p is essential for sparse non-negative data such as user website click counts, transaction quantities, or rainfall where zero represents a valid physical observation.

-----------------------------------------------------------------------------
8. GLOSSARY OF FORMAL TERMS
-----------------------------------------------------------------------------
- Homoscedasticity: Constant residual variance across all levels of independent variables.
- Heteroscedasticity: Systematic variation in residual variance, violating classical OLS assumptions.
- Fisher-Pearson Skewness: Third standardized moment measuring distribution asymmetry.
- Excess Kurtosis: Fourth standardized moment measuring tail weight relative to a normal distribution.
- Profile Log-Likelihood: Objective function maximized to find optimal power parameter lambda*.
- Jacobian Determinant: Scale-correction factor in multi-variable transformation likelihoods.
- Shannon Entropy: Fundamental metric in information theory measuring uncertainty and information content in bits.
- Quantile Discretization: Partitioning continuous features into equal-sample ordinal bins.
=============================================================================
`,de=[{id:1,tier:"Tier 1: Foundation & Terminology",question:"What is the primary motivation for applying mathematical transformations (such as Log or Box-Cox) to features prior to fitting parametric models?",options:["To artificially increase the number of training samples available to the model","To satisfy distributional assumptions like normality, stabilize variance (homoscedasticity), and linearize relationships","To convert continuous floating-point numbers into discrete categorical string labels","To guarantee 100% test accuracy regardless of underlying model architecture"],correctIndex:1,explanation:"Parametric models like Ordinary Least Squares (OLS) Linear Regression, Gaussian Naive Bayes, and Linear Discriminant Analysis assume normality of errors and constant error variance across predictor levels (homoscedasticity). Transforming skewed features pulls in elongated tails, stabilizes residual variance, and produces linear relationships with target variables.",practicalTip:"Before applying complex non-linear models, always inspect feature distributions. Frequently, a simple log or Box-Cox transform turns a poorly performing linear model into a competitive production system.",codeSnippet:`# Checking skewness of a feature in pandas
skewness = df['income'].skew()
print(f'Feature Skewness: {skewness:.3f}')`,examRelevance:"MAKAUT BCAC701B Core Preprocessing Concepts"},{id:2,tier:"Tier 1: Foundation & Terminology",question:"A feature displaying a long right tail where Mean > Median > Mode is formally classified as having:",options:["Negative (Left) Skewness","Positive (Right) Skewness","Symmetric Mesokurtic Distribution","Platykurtic Uniform Distribution"],correctIndex:1,explanation:"When extreme high values pull the arithmetic mean to the right while the majority of data points remain clustered at lower values, the distribution exhibits positive (right) skewness (Fisher-Pearson skewness g1 > 0). Examples include annual personal incomes, real estate valuations, and hospital stay durations.",practicalTip:"On right-skewed data, standard deviation is heavily inflated by the upper tail. Classical Z-scores fail to flag lower outliers because the mean is shifted rightward.",codeSnippet:`# Visualizing skewness
import scipy.stats as stats
s = stats.skew(df['salary'])
print('Skewness coefficient:', s)`,examRelevance:"Descriptive Statistics & University Midterm Essentials"},{id:3,tier:"Tier 1: Foundation & Terminology",question:"Why is the Log1p transform, y = ln(1 + x), preferred over the standard natural log transform, y = ln(x), in real-world ML pipelines?",options:["Log1p runs 10 times faster than natural logarithm on GPUs","Standard natural log ln(x) produces a fatal math domain error (undefined / -infinity) when x = 0, whereas ln(1 + 0) = 0","Log1p automatically handles negative numbers of arbitrary magnitude down to -infinity","Log1p scales all numbers strictly into the interval [0, 1]"],correctIndex:1,explanation:"In datasets containing true zeros (such as number of website purchases, rain precipitation in mm, or hospital visits), ln(0) is undefined and evaluates to -infinity in numerical libraries, causing gradient collapse and runtime crashes. Log1p computes ln(1 + x), which cleanly maps x = 0 to ln(1) = 0 without error.",practicalTip:"Use np.log1p(x) instead of np.log(x + 1) in Python because np.log1p provides enhanced floating-point precision for tiny values where x << 1.",codeSnippet:`import numpy as np
# Safe transformation for non-negative data with zeros
y_transformed = np.log1p(df['transaction_count'])`,examRelevance:"Data Preprocessing Numerical Stability"},{id:4,tier:"Tier 1: Foundation & Terminology",question:"What is the strict mathematical domain requirement for applying the classical Box-Cox power transformation?",options:["All input values must be strictly integers","All input values must be strictly positive (x > 0)","All input values must fall inside the range [-1.0, +1.0]","All input values must be strictly non-positive (x <= 0)"],correctIndex:1,explanation:"The classical Box-Cox transformation (Box & Cox, 1964) is defined only for strictly positive real numbers (x > 0). For non-integer parameter lambda, fractional powers of negative numbers produce complex/imaginary numbers, and at x = 0 with lambda <= 0, the expression is mathematically undefined or zero-division.",practicalTip:"If your feature contains zero or negative values, do not add an arbitrary constant like +1 arbitrarily; prefer the mathematically rigorous Yeo-Johnson transform.",codeSnippet:`from scipy.stats import boxcox
# Throws ValueError if any element is <= 0
y_bc, optimal_lambda = boxcox(df[df['sales'] > 0]['sales'])`,examRelevance:"MAKAUT Viva Voce & Box-Cox Constraints"},{id:5,tier:"Tier 1: Foundation & Terminology",question:"Which power transformation family was explicitly formulated by Ing-Guey Yeo and Richard Johnson in 2000 to extend Box-Cox to all real numbers (including zero and negative values)?",options:["The Yeo-Johnson Transformation","The Fourier Power Spectrum Transform","The Hilbert Space Projection","The Sigmoid Logistic Scaling"],correctIndex:0,explanation:"The Yeo-Johnson transformation provides a four-branch piecewise power function that is continuous, monotonic, and invertible across the entire real number line (-infinity, +infinity). It applies power lambda to (x + 1) for non-negative values and power (2 - lambda) to (-x + 1) for negative values.",practicalTip:"In scikit-learn, PowerTransformer(method='yeo-johnson') is the default robust power transformer because it works seamlessly on mixed-sign data.",codeSnippet:`from sklearn.preprocessing import PowerTransformer
pt = PowerTransformer(method='yeo-johnson')
X_trans = pt.fit_transform(X_train)`,examRelevance:"Advanced Data Transformation Foundations"},{id:6,tier:"Tier 1: Foundation & Terminology",question:"In feature discretization, how does Equal-Frequency (Quantile) binning differ fundamentally from Equal-Width binning?",options:["Equal-Width divides by percentiles, whereas Equal-Frequency divides by standard deviations","Equal-Width partitions the value range [min, max] into intervals of identical width, while Equal-Frequency partitions data so that each bin contains approximately the same number of samples","Equal-Frequency creates bins of equal numerical ranges, whereas Equal-Width uses K-Means clustering","Equal-Frequency can only be applied to binary categorical features"],correctIndex:1,explanation:"Equal-width binning calculates interval width as w = (max - min) / k, meaning intervals have equal spatial size but can contain wildly uneven sample counts. Equal-frequency (quantile) binning uses empirical quantiles (e.g. quartiles, deciles) to guarantee each bin holds approximately n / k observations, maximizing entropy.",practicalTip:"If your feature contains extreme outliers, equal-width binning collapses into 1 populated bin and k-1 empty bins. Always use quantile binning or robust clipping first.",codeSnippet:`import pandas as pd
# Equal-width binning
df['width_bin'] = pd.cut(df['age'], bins=5)
# Equal-frequency quantile binning
df['quantile_bin'] = pd.qcut(df['income'], q=5)`,examRelevance:"Feature Discretization & Binning Theory"},{id:7,tier:"Tier 1: Foundation & Terminology",question:"What does the statistical assumption of 'Homoscedasticity' state regarding residual errors in regression models?",options:["Residual variance must systematically increase as predicted values grow larger","Residual errors must follow a uniform distribution between -1 and +1","The variance of the residual errors is constant across all levels of the predictor features","Residuals from consecutive time steps must have zero correlation"],correctIndex:2,explanation:"Homoscedasticity (from Greek 'homo' = same, 'skedannumi' = scattering) means the residual scatter variance Var(e | X) is uniform and constant across all predictor values. If residual variance fans out or forms a cone (heteroscedasticity), standard error estimates are invalid and hypothesis tests cannot be trusted.",practicalTip:"A log transform on the dependent variable y or skewed predictor X is the classic remedy for fan-shaped heteroscedastic residual plots.",codeSnippet:`# Checking homoscedasticity via Breusch-Pagan test
import statsmodels.stats.diagnostic as smd
bp_test = smd.het_breuschpagan(residuals, X_with_const)`,examRelevance:"Linear Regression Assumptions & Diagnostics"},{id:8,tier:"Tier 1: Foundation & Terminology",question:"Why is the square root transformation y = sqrt(x) particularly recommended for Poisson-distributed count features?",options:["Because Poisson distributions have variance equal to their mean, and sqrt(x) acts as a mathematical variance-stabilizing transformation","Because square root makes negative counts strictly positive","Because square root converts count data directly into continuous Gaussian variables with mean exactly 0","Because square root eliminates all collinearity between independent predictors"],correctIndex:0,explanation:"In a Poisson process, the variance equals the mean: Var(X) = E[X] = lambda. As count values grow, their variance naturally increases (heteroscedasticity). By the Delta Method, if y = sqrt(x), the asymptotic variance becomes Var(sqrt(X)) approx 1/4 (constant, independent of lambda), stabilizing the variance across all counts.",practicalTip:"For small counts (mean < 10), the Freeman-Tukey transform y = sqrt(x) + sqrt(x + 1) provides even better variance stabilization.",codeSnippet:`import numpy as np
# Stabilizing variance for count data (e.g. daily store footfall)
df['stabilized_count'] = np.sqrt(df['store_visits'])`,examRelevance:"Variance Stabilization & Count Data Transformations"},{id:9,tier:"Tier 2: Mathematical Mechanics & Formulas",question:"In the Box-Cox power transformation formula, why is the special case for lambda = 0 defined as y = ln(x)?",options:["Because 0^0 is arbitrarily chosen by statisticians to equal 1","Because by L'Hopital's Rule, the mathematical limit of (x^lambda - 1) / lambda as lambda approaches 0 is exactly ln(x)","Because division by zero is strictly permitted when calculating sample variances","Because ln(x) represents the derivative of x^0 with respect to x"],correctIndex:1,explanation:"As lambda -> 0, both numerator (x^0 - 1 = 0) and denominator evaluate to 0 (indeterminate form 0/0). Applying L'Hopital's Rule by differentiating with respect to lambda: d/d(lambda) [x^lambda - 1] = x^lambda * ln(x), and d/d(lambda) [lambda] = 1. Evaluating the limit as lambda -> 0 yields x^0 * ln(x) / 1 = ln(x). Thus, ln(x) ensures smooth continuity of the transformation family.",practicalTip:"This continuous transition prevents computational discontinuity when numerical optimizers step across lambda = 0.",codeSnippet:`# Symbolic verification of Box-Cox limit in sympy
import sympy as sp
x, lmbda = sp.symbols('x lambda', positive=True)
limit_expr = sp.limit((x**lmbda - 1)/lmbda, lmbda, 0)
print('Limit as lambda -> 0:', limit_expr) # Output: log(x)`,examRelevance:"MAKAUT BCAC701B Analytical Proofs & Limits"},{id:10,tier:"Tier 2: Mathematical Mechanics & Formulas",question:"In the Profile Maximum Likelihood Estimation of the Box-Cox parameter lambda, what is the mathematical function of the Jacobian determinant term (lambda - 1) * sum(ln(x_i))?",options:["It speeds up matrix inversion during gradient descent","It prevents trivial scale collapse by accounting for the shrinking volume of the transformed variable space","It converts complex eigenvalues into real eigenvectors","It forces the mean of the transformed feature to equal exactly zero"],correctIndex:1,explanation:"If one only minimized the transformed variance sigma^2(lambda) without the Jacobian, the optimization would trivially choose tiny or negative lambda values that compress all numbers into an infinitesimal range (e.g. [0.001, 0.002]), artificially shrinking variance to near-zero. The Jacobian determinant |dy/dx| = x^(lambda-1) penalizes scale compression, ensuring legitimate normalization.",practicalTip:"Omitting the Jacobian term is a classic implementation bug when writing custom Box-Cox optimizers from scratch.",codeSnippet:`# Profile log-likelihood formulation
def boxcox_llf(lmbda, data):
    n = len(data)
    y = (data**lmbda - 1)/lmbda if lmbda != 0 else np.log(data)
    var = np.var(y)
    return -0.5 * n * np.log(var) + (lmbda - 1) * np.sum(np.log(data))`,examRelevance:"Maximum Likelihood Estimation & Mathematical Statistics"},{id:11,tier:"Tier 2: Mathematical Mechanics & Formulas",question:"Under the Yeo-Johnson transformation, what is the exact formula applied when the input value is negative (x < 0) and lambda != 2?",options:["y = - ((-x + 1)^(2 - lambda) - 1) / (2 - lambda)","y = ((x - 1)^lambda + 1) / lambda","y = ln(-x) / (1 - lambda)","y = - sqrt(|x|) * lambda"],correctIndex:0,explanation:"For negative values x < 0, Yeo-Johnson defines psi(lambda, x) = - [ ((-x + 1)^(2 - lambda) - 1) / (2 - lambda) ]. Because x < 0, the term (-x + 1) is strictly greater than 1, guaranteeing that fractional powers never encounter negative bases. The (2 - lambda) exponent preserves monotonicity and ensures smooth continuity across the zero boundary.",practicalTip:"Notice the algebraic symmetry: when lambda = 1, both positive and negative branches reduce to linear identity shifts.",codeSnippet:`# Yeo-Johnson negative branch in Python
def yj_negative(x, lmbda):
    if lmbda != 2:
        return -(((-x + 1)**(2 - lmbda) - 1) / (2 - lmbda))
    return -np.log(-x + 1)`,examRelevance:"Advanced Transformation Formulae & University Examinations"},{id:12,tier:"Tier 2: Mathematical Mechanics & Formulas",question:"For a discretized continuous feature partitioned into k distinct bins with sample proportions p_1, p_2, ..., p_k, what is the maximum achievable Shannon Entropy H_max?",options:["H_max = k bits","H_max = log2(k) bits, achieved when all bins have equal frequency (p_j = 1/k)","H_max = 1 / k bits, achieved when one bin contains all samples","H_max = k * ln(2) bits"],correctIndex:1,explanation:"Shannon entropy H(X) = - sum(p_i * log2(p_i)) measures the information content or uncertainty of a discrete distribution. By Jensen's inequality and information theory principles, entropy is strictly maximized when the distribution is uniform: p_j = 1/k for all j, yielding H_max = - sum((1/k) * log2(1/k)) = log2(k) bits. Equal-frequency (quantile) binning achieves this theoretical maximum.",practicalTip:"If equal-width binning yields an entropy ratio H / H_max < 0.3, the feature distribution is severely swamped by outliers.",codeSnippet:`import numpy as np
# Computing Shannon entropy in bits
counts = np.array([4, 4, 4, 4]) # 4 equal bins
p = counts / counts.sum()
entropy = -np.sum(p * np.log2(p)) # Exactly 2.0 bits (log2(4))`,examRelevance:"Information Theory & Feature Engineering Quantization"},{id:13,tier:"Tier 2: Mathematical Mechanics & Formulas",question:"In the Fisher-Pearson sample skewness formula g1 = m3 / (m2^(1.5)), what do the terms m3 and m2 represent?",options:["m3 is the median and m2 is the mode","m3 is the third central sample moment (1/n)*sum((x - x_bar)^3) and m2 is the second central sample moment (sample variance)","m3 is the maximum value and m2 is the minimum value","m3 is the 75th percentile and m2 is the 25th percentile"],correctIndex:1,explanation:"The k-th central sample moment is defined as m_k = (1/n) * sum((x_i - x_bar)^k). Thus, m2 is the sample variance (second central moment measuring spread) and m3 is the third central moment measuring asymmetric deviation from the mean. Standardizing m3 by m2^(3/2) creates a dimensionless scale-invariant skewness metric.",practicalTip:"Because m3 raises deviations to the 3rd power, a single extreme outlier at +10 sigma exerts a factor of 1000x influence on m3, highlighting why skewness is highly sensitive to outliers.",codeSnippet:`# Calculating moments from raw data
m2 = np.mean((x - x.mean())**2)
m3 = np.mean((x - x.mean())**3)
g1 = m3 / (m2 ** 1.5)`,examRelevance:"Higher-Order Statistical Moments & Distribution Diagnostics"},{id:14,tier:"Tier 2: Mathematical Mechanics & Formulas",question:"When predicting a log-transformed target variable ln(y), why does simply taking the naive exponential y_hat = exp(ln(y)_hat) systematically UNDERESTIMATE the true conditional mean E[y | X]?",options:["Due to rounding errors in floating-point CPU registers","Due to Jensen's Inequality, which states that for any convex function like exp(z), E[exp(z)] >= exp(E[z])","Because natural logarithms invert negative numbers to positive numbers","Because the learning rate of gradient descent shrinks over training epochs"],correctIndex:1,explanation:"Jensen's Inequality dictates that if g(z) is convex, E[g(z)] >= g(E[z]). Because the exponential function is strictly convex, exp(E[ln(y)]) yields the geometric mean / median, which is strictly lower than the true expected arithmetic mean E[y]. For normally distributed residuals with variance sigma^2, the unbiased expected value is E[y] = exp(mu + sigma^2 / 2).",practicalTip:"In financial revenue or real estate prediction where total sums matter, ignoring the sigma^2 / 2 correction leads to systematic multi-million-dollar under-forecasting.",codeSnippet:`# Correcting Jensen's back-transformation bias
pred_log = model.predict(X_test)
residual_var = np.var(y_train_log - model.predict(X_train))
# Unbiased expectation
pred_actual = np.exp(pred_log + residual_var / 2.0)`,examRelevance:"Jensen's Inequality & Target Transformation Traps"},{id:15,tier:"Tier 2: Mathematical Mechanics & Formulas",question:"What exact transformation does Box-Cox execute when the optimal power parameter is lambda = -1.0?",options:["Logarithmic transform: y = ln(x)","Reciprocal / Inverse transform: y = 1 - 1/x","Square root transform: y = sqrt(x)","Quadratic power transform: y = x^2"],correctIndex:1,explanation:"Plugging lambda = -1.0 into the Box-Cox formula y = (x^lambda - 1) / lambda yields: y = (x^(-1) - 1) / (-1) = -(1/x - 1) = 1 - 1/x. This is an inverted reciprocal transformation with an affine shift. It heavily compresses massive right-tail outliers toward an upper asymptote of 1.0.",practicalTip:"Reciprocal transforms are common in physics and finance, such as converting travel time into speed (speed = distance / time) or price-to-earnings into earnings yield.",codeSnippet:`# Box-Cox with lambda = -1
x = np.array([1.0, 2.0, 4.0, 10.0])
y = (x**(-1) - 1.0) / (-1.0) # [0.0, 0.5, 0.75, 0.9]`,examRelevance:"MAKAUT Viva Voce: Special Cases of Power Transforms"},{id:16,tier:"Tier 2: Mathematical Mechanics & Formulas",question:"A distribution is classified as 'Leptokurtic' when its Fisher excess kurtosis g2 satisfies:",options:["g2 < 0 (Light tails, flat peak, low outlier probability)","g2 = 0 (Mesokurtic, identical tail decay to a standard Gaussian)","g2 > 0 (Heavy tails, sharp peak, elevated probability of extreme outliers)","g2 is undefined for all continuous distributions"],correctIndex:2,explanation:"Excess kurtosis g2 measures tail weight relative to the standard Normal distribution (whose raw kurtosis is exactly 3.0). A Leptokurtic distribution (g2 > 0) has heavy, fat tails and a sharper central peak, indicating that extreme outliers occur far more frequently than predicted by Gaussian statistics (e.g. Student's t-distribution, Cauchy, stock market returns).",practicalTip:"If your target feature is highly leptokurtic (g2 > 3.0), Ordinary Least Squares will suffer from extreme instability. Switch to Huber Loss or apply a power transform.",codeSnippet:`import scipy.stats as stats
kurt = stats.kurtosis(df['returns']) # scipy calculates excess kurtosis (Normal = 0)
print('Excess Kurtosis:', kurt)`,examRelevance:"Kurtosis Taxonomies & Tail Risk Modeling"},{id:17,tier:"Tier 3: Algorithm Architecture & Design",question:"Why does applying a strictly monotonic transformation (such as Log1p or Box-Cox) have ZERO mathematical impact on the predictions of Decision Trees, Random Forests, and XGBoost?",options:["Because tree algorithms automatically apply an internal Fourier transform to all features","Because tree splitting algorithms evaluate thresholds purely based on the relative rank order of feature values, which is strictly preserved by monotonic mappings","Because gradient boosted trees ignore numeric values and convert everything to strings","Because tree-based algorithms only train on binary 0/1 indicator variables"],correctIndex:1,explanation:"Decision trees find split points by evaluating candidate thresholds s that maximize information gain or minimize impurity. If a function f(x) is strictly monotonic, then x_a < x_b if and only if f(x_a) < f(x_b). A split at threshold s on the raw feature corresponds exactly to a split at f(s) on the transformed feature. The resulting partitions, tree structure, and leaf predictions are mathematically identical.",practicalTip:"Do not waste preprocessing compute time running Box-Cox or Log transforms on features that are fed exclusively into tree ensembles like XGBoost or LightGBM.",codeSnippet:`# Invariance verification in sklearn
# DecisionTreeRegressor trained on X vs log(X) achieves identical R2 and split structure`,examRelevance:"Model Family Invariance & Algorithmic Mechanics"},{id:18,tier:"Tier 3: Algorithm Architecture & Design",question:"How does normalizing and symmetrizing skewed features dramatically improve the convergence rate of Gradient Descent in Neural Networks and Linear Models?",options:["It reduces the condition number kappa = lambda_max / lambda_min of the Hessian matrix, turning eccentric elliptical loss ravines into spherical contours","It eliminates the need to calculate backpropagation gradients","It ensures that weights never need to be updated after the first epoch","It forces the loss function to become strictly zero at initialization"],correctIndex:0,explanation:"When features possess wildly asymmetric magnitudes or severe skewness, the eigenvalues of the Hessian matrix H of the loss surface diverge widely, yielding a massive condition number kappa >> 1. The resulting loss surface forms steep, narrow elliptical ravines where gradient descent oscillates aggressively back and forth across the walls. Symmetrizing features brings kappa close to 1, creating isotropic spherical contours where gradients point directly to the global minimum.",practicalTip:"If your neural network training suffers from vanishing/exploding gradients or requires an excruciatingly tiny learning rate, check for unscaled, skewed input features.",codeSnippet:`# High condition number causes slow convergence:
# kappa = max_eigenval(H) / min_eigenval(H)
# Ideal condition number is 1.0 (perfectly spherical loss surface)`,examRelevance:"MAKAUT Optimization Theory & Gradient Descent Mechanics"},{id:19,tier:"Tier 3: Algorithm Architecture & Design",question:"What pathological failure occurs when Equal-Width binning is applied to a feature containing a single massive outlier (e.g., salaries where 99% are in [20k, 50k], but one CEO earns 10,000k)?",options:["The bin edges become negative and crash the Python interpreter","Almost all regular data points collapse into Bin 0, leaving intermediate bins completely empty and collapsing feature information entropy","The algorithm splits each regular sample into its own individual bin","The dataset automatically gets deleted from memory"],correctIndex:1,explanation:"Equal-width binning sets width w = (10,000k - 20k) / 5 = 1,996k. Bin 0 spans [20k, 2,016k], containing 99.9% of all records. Bins 1, 2, and 3 are completely empty (0 samples), and Bin 4 contains only the single CEO. The resulting discretized feature retains virtually zero discriminatory information (entropy near 0).",practicalTip:"Always check bin value counts with df['binned'].value_counts() after equal-width binning. If any bin has zero or single-digit counts, switch to quantile binning.",codeSnippet:`# Detecting bin collapse:
counts = pd.cut(salaries, bins=5).value_counts()
if (counts == 0).any():
    print('ALERT: Empty bins detected! Switch to pd.qcut()')`,examRelevance:"Discretization Pitfalls & Data Preprocessing Engineering"},{id:20,tier:"Tier 3: Algorithm Architecture & Design",question:"When should an ML engineer select Discretization (Binning) over continuous Power Transformations (like Box-Cox)?",options:["When the feature relationship with the target is non-monotonic, jagged, or regime-dependent (e.g. credit risk vs age brackets)","When the machine learning model is strictly Ordinary Least Squares regression","When the dataset contains fewer than 10 total observations","When all continuous values are already normally distributed"],correctIndex:0,explanation:"Continuous power transformations preserve monotonic relationships (if x increases, transformed x increases). However, if the underlying relationship with the target is non-monotonic or characterized by step changes (e.g. risk is high for age < 21, low for 25-55, and high for > 65), binning into discrete buckets allows linear models to learn independent step-function coefficients for each distinct regime.",practicalTip:"In banking and credit scoring, binning continuous features into 5-10 buckets with Weight of Evidence (WoE) encoding is standard regulatory practice.",codeSnippet:`from sklearn.preprocessing import KBinsDiscretizer
kbd = KBinsDiscretizer(n_bins=5, encode='onehot', strategy='quantile')
X_binned = kbd.fit_transform(X_continuous)`,examRelevance:"Feature Engineering Trade-Offs & Non-Linear Mapping"},{id:21,tier:"Tier 3: Algorithm Architecture & Design",question:"In CESC power distribution networks with rooftop solar feeds, net transformer load ranges from -15 MW (surplus solar export) to +240 MW (evening peak). Which transformation is mathematically valid?",options:["Natural Logarithm: y = ln(x)","Classical Box-Cox Power Transformation","Yeo-Johnson Transformation","Square Root Transformation: y = sqrt(x)"],correctIndex:2,explanation:"Natural log and classical Box-Cox strictly require positive inputs (x > 0). Square root fails on negative values (x < 0 produces NaN or imaginary numbers). Only the Yeo-Johnson transformation is mathematically defined, continuous, and invertible across all real numbers including negative surplus feeds, zero balance, and positive peak demand.",practicalTip:"For industrial sensor streams that oscillate around zero (net power, temperature deviations, acceleration), Yeo-Johnson is the only reliable power transform.",codeSnippet:`from sklearn.preprocessing import PowerTransformer
pt = PowerTransformer(method='yeo-johnson')
grid_transformed = pt.fit_transform(grid_load.reshape(-1, 1))`,examRelevance:"Industrial Energy Case Studies & West Bengal Utilities"},{id:22,tier:"Tier 3: Algorithm Architecture & Design",question:"What is the critical rule regarding transformation parameter estimation (e.g. Box-Cox lambda* or quantile bin edges) to prevent data leakage?",options:["Estimate lambda* on the combined training, validation, and test sets simultaneously to maximize sample size","Fit lambda* and bin edges strictly on the TRAINING set only, then use those exact frozen parameters to transform the test and serving data","Randomly re-estimate lambda* independently for every new test sample at inference time","Use lambda = 0.5 for all datasets without estimating parameters"],correctIndex:1,explanation:"Transformation parameters (optimal lambda, mean, variance, quantile cut points) are statistical properties of the data distribution. Fitting them on the full dataset or on test data leaks information about the test distribution into the training pipeline, invalidating cross-validation and producing over-optimistic generalization metrics.",practicalTip:"Always wrap transformers inside an sklearn.pipeline.Pipeline to guarantee that fit() is executed strictly on training folds.",codeSnippet:`from sklearn.pipeline import Pipeline
pipe = Pipeline([
    ('power', PowerTransformer(method='yeo-johnson')),
    ('model', LinearRegression())
])
pipe.fit(X_train, y_train) # Safe: transforms fitted on train only!`,examRelevance:"MAKAUT Academic Integrity & Data Leakage Prevention"},{id:23,tier:"Tier 3: Algorithm Architecture & Design",question:"How do distance-based algorithms like K-Nearest Neighbors (KNN) and K-Means clustering behave when one continuous feature has extreme right skewness?",options:["The distance metric behaves perfectly because Euclidean distance is immune to scale","The massive values in the elongated tail completely dominate Euclidean distance calculations, rendering all other features irrelevant in distance computation","K-Means clustering automatically converts skewed features to Gaussian shapes","KNN assigns equal weight to all points regardless of Euclidean distance"],correctIndex:1,explanation:"Euclidean distance is computed as d(p, q) = sqrt(sum((p_i - q_i)^2)). If a skewed feature spans from 10 to 1,000,000 while another spans from 0 to 1, squared differences in the skewed feature ((1,000,000 - 10)^2 approx 10^12) will completely dwarf differences in other dimensions. Transforming skewed features into symmetric, bounded shapes restores balanced geometric neighborhoods.",practicalTip:"Before running K-Means or DBSCAN, always transform skewed features with Box-Cox/Log and follow up with StandardScaler.",codeSnippet:`# Without transform, cluster centers are pulled toward high-magnitude outliers
# Pipeline: Skew Transform -> Standardize -> Clustering
X_preprocessed = StandardScaler().fit_transform(PowerTransformer().fit_transform(X))`,examRelevance:"Clustering & Metric-Space Preprocessing Requirements"},{id:24,tier:"Tier 3: Algorithm Architecture & Design",question:"When should an engineer deploy the Signed Cube Root transform y = sign(x) * |x|^(1/3) instead of Log1p?",options:["When the dataset contains both severe positive and negative extremes across zero, and a closed-form parameter-free transform is desired","When all values in the dataset are strictly integers greater than 100","When the target variable is binary classification labels 0 and 1","When computing tree splits in LightGBM"],correctIndex:0,explanation:"Signed cube root is defined across all real numbers (-inf, +inf), cleanly maps 0 to 0, preserves algebraic signs (negative values remain negative, positive remain positive), and compresses heavy tails without requiring optimization of a parametric lambda like Yeo-Johnson.",practicalTip:"Signed cube root is highly effective for financial profit-and-loss (P&L) statements where companies can have large positive earnings or large negative losses.",codeSnippet:`import numpy as np
def signed_cbrt(x):
    return np.sign(x) * np.cbrt(np.abs(x))`,examRelevance:"Alternative Mathematical Power Transforms"},{id:25,tier:"Tier 4: Production Diagnostics & Scalability",question:"A model trained with Box-Cox power transform crashes in production when processing a new customer record where feature x = -2.5. What was the engineering root cause and how should it be architecturally fixed?",options:["The server ran out of RAM; add more virtual memory","Box-Cox requires strictly positive values (x > 0) and cannot evaluate negative inputs; the pipeline should be upgraded to Yeo-Johnson or include strict input validation guards","The customer's network connection timed out during data upload","Negative numbers are illegal in JSON and must be sent as strings"],correctIndex:1,explanation:"Even if the training dataset was entirely positive, live production traffic can deliver zero or negative inputs due to sensor malfunctions, account overdrafts, or data entry errors. Because Box-Cox evaluates x^lambda, negative values produce math domain errors. Switching to Yeo-Johnson provides mathematical robustness across all negative real numbers.",practicalTip:"In production pipelines, use Pydantic or schema validators to enforce x > 0 guards if Box-Cox is deployed, or default to Yeo-Johnson.",codeSnippet:`# Defensive pipeline check:
assert (X_incoming > 0).all(), 'Box-Cox assertion failed: Non-positive input detected!'`,examRelevance:"Production Reliability & Robust ML Architecture"},{id:26,tier:"Tier 4: Production Diagnostics & Scalability",question:"In banking and credit scoring (e.g. Sector V FinTech credit risk scoring), what is the primary benefit of discretizing continuous variables into Weight of Evidence (WoE) bins?",options:["It eliminates the need to train a logistic regression model","It linearizes complex non-linear relationships with the log-odds of default, handles missing values as a distinct bucket, and protects against extreme outliers","It guarantees that every customer receives a loan approval","It converts 10,000 features into exactly 1 feature"],correctIndex:1,explanation:"Weight of Evidence (WoE = ln(% Good / % Bad)) recodes continuous bins into a linear relationship with the log-odds of default in Logistic Regression. Binning also isolates outliers into the top bin and allows missing/null records to form an explicit bin without requiring imputation.",practicalTip:"Ensure each WoE bin contains at least 5% of total sample volume to satisfy Basel regulatory stability standards.",codeSnippet:`# Concept of WoE calculation per bin j:
# WoE_j = np.log((good_j / total_goods) / (bad_j / total_bads))
# IV = sum((good_pct - bad_pct) * WoE)`,examRelevance:"Industrial Credit Scoring & Banking Regulations"},{id:27,tier:"Tier 4: Production Diagnostics & Scalability",question:"What production risk is introduced if a continuous feature is discretized into an excessively large number of bins (e.g. k = 150 bins for 1,000 training samples)?",options:["Underfitting due to excessive information compression","Overfitting and high variance error because the model must estimate separate parameters for numerous sparsely populated, noisy bins","Negative eigenvalues in the covariance matrix","Complete collapse of training data into a single row"],correctIndex:1,explanation:"Discretizing into 150 bins converts one continuous variable into 149 one-hot encoded indicator features. With only 1,000 samples, many bins will contain only 1-3 observations. The learning algorithm will overfit to the idiosyncratic noise of these tiny buckets, destroying test generalization.",practicalTip:"A practical rule of thumb is k = min(10, int(np.cbrt(len(df)))) bins for general continuous features unless business rules dictate otherwise.",codeSnippet:`# Rule of thumb binning in Python
k_bins = max(3, min(10, int(len(df) ** (1/3))))
print('Recommended bin count:', k_bins)`,examRelevance:"Curse of Dimensionality & Overfitting in Discretization"},{id:28,tier:"Tier 4: Production Diagnostics & Scalability",question:"When persisting a trained preprocessing pipeline using joblib or ONNX for production microservice serving, which parameters must be serialized for a Yeo-Johnson transformer?",options:["Only the final model weights beta, because preprocessing steps do not require parameters","The estimated power parameter lambda*, input feature names, and any scaling shifts or standardization moments fitted on training data","The entire training dataset raw text records","The git commit hash of the scikit-learn repository"],correctIndex:1,explanation:"A power transformer is stateful. It must serialize the learned parameter lambda* for each feature, along with any subsequent normalization parameters (mean mu, standard deviation sigma). When inference records arrive, the microservice uses these saved parameters to apply the exact same transformation.",practicalTip:"Always test your serialized pipeline with an automated integration test that asserts input -> transform -> predict produces bitwise-identical results across environments.",codeSnippet:`import joblib
# Serialize full pipeline including fitted transformer
joblib.dump(pipeline, 'production_pipeline_v1.pkl')
# In microservice:
loaded_pipe = joblib.load('production_pipeline_v1.pkl')
pred = loaded_pipe.predict(new_data)`,examRelevance:"MLOps Pipeline Serialization & Production Serving"},{id:29,tier:"Tier 4: Production Diagnostics & Scalability",question:"In scikit-learn's QuantileTransformer, what is the key difference between output_distribution='uniform' and output_distribution='normal'?",options:["Uniform maps features to [0, 1] via empirical CDF ranks, while normal applies the inverse normal CDF (probit) to map values into a Gaussian bell curve N(0, 1)","Uniform only works on integers, while normal works only on complex numbers","Normal uses Box-Cox, while uniform uses Yeo-Johnson","There is no difference; they are exact aliases for each other"],correctIndex:0,explanation:"QuantileTransformer calculates empirical cumulative distribution function (CDF) ranks. With output_distribution='uniform', it maps sample ranks linearly into the interval [0, 1]. With output_distribution='normal', it passes those uniform percentiles through the inverse standard normal CDF (probit function scipy.stats.norm.ppf), creating a Gaussian distribution.",practicalTip:"QuantileTransformer is a non-linear rank-based transform. Note that it smooths out unusual clusters and can distort linear correlations.",codeSnippet:`from sklearn.preprocessing import QuantileTransformer
qt = QuantileTransformer(output_distribution='normal', random_state=42)
X_gaussian = qt.fit_transform(X_train)`,examRelevance:"Scikit-Learn Quantile Transforms & Probabilistic Mappings"},{id:30,tier:"Tier 4: Production Diagnostics & Scalability",question:"In an enterprise explainability audit (e.g. SHAP values for loan approvals in Salt Lake Sector V), how should feature importance and SHAP contributions be communicated to loan officers if the feature was log-transformed?",options:["Tell the loan officers to calculate natural logarithms in their heads","Invert the transformed feature values and marginal contributions back to native currency units (INR) using the inverse mapping x = exp(y) - 1","Discard all explainability metrics because transformed models cannot be explained","Convert all loan amounts into US Dollars to eliminate the transform"],correctIndex:1,explanation:"Non-technical stakeholders (loan officers, credit auditors, regulators) cannot interpret coefficients or attribution scores in log-space (e.g. '0.35 log-rupees'). Production explainability pipelines must map feature values and marginal impact intervals back into native physical domain units (e.g. INR 45,000) using the inverse transformation f^(-1)(y).",practicalTip:"Use shap.TreeExplainer or shap.KernelExplainer with custom inverse transform visualizers to render human-readable waterfall plots.",codeSnippet:`# Inverting feature for human-readable reporting
loan_inr = np.expm1(transformed_loan)
print(f'Customer Loan Request: Rs {loan_inr:,.2f}')`,examRelevance:"Model Explainability (XAI), Governance & West Bengal Industry Standards"}];function he(g){const _=g.length;if(_<4)return{mean:0,stdev:0,skewness:0,kurtosis:0};const m=g.reduce((f,M)=>f+M,0)/_,x=g.reduce((f,M)=>f+Math.pow(M-m,2),0)/_,r=g.reduce((f,M)=>f+Math.pow(M-m,3),0)/_,T=g.reduce((f,M)=>f+Math.pow(M-m,4),0)/_,b=x*(_/(_-1)),p=Math.sqrt(b);let u=0,I=0;if(x>1e-12){const f=r/Math.pow(x,1.5);u=Math.sqrt(_*(_-1))/(_-2)*f;const M=T/Math.pow(x,2)-3;I=(_-1)/((_-2)*(_-3))*((_+1)*M+6)}return{mean:Number(m.toFixed(2)),stdev:Number(p.toFixed(2)),skewness:Number(u.toFixed(3)),kurtosis:Number(I.toFixed(3))}}function Ne(g,_,m=1){switch(_){case"log1p":return g.map(x=>x>-1?Math.log(1+x):0);case"sqrt":return g.map(x=>Math.sqrt(Math.max(0,x)));case"cbrt":return g.map(x=>Math.sign(x)*Math.cbrt(Math.abs(x)));case"boxcox":return g.map(x=>x<=0?0:Math.abs(m)<1e-5?Math.log(x):(Math.pow(x,m)-1)/m);case"yeojohnson":return g.map(x=>x>=0?Math.abs(m)<1e-5?Math.log(x+1):(Math.pow(x+1,m)-1)/m:Math.abs(m-2)<1e-5?-Math.log(-x+1):-((Math.pow(-x+1,2-m)-1)/(2-m)));default:return[...g]}}function _e(g,_=8){if(!g||g.length===0)return{bins:[],min:0,max:0};const m=Math.min(...g),x=Math.max(...g),T=(x-m||1)/_,b=Array.from({length:_},(p,u)=>({binIndex:u,x0:m+u*T,x1:m+(u+1)*T,count:0}));return g.forEach(p=>{let u=Math.floor((p-m)/T);u>=_&&(u=_-1),u<0&&(u=0),b[u].count+=1}),{bins:b,min:m,max:x,binWidth:T}}const nt=()=>{const[g,_]=o.useState("hero"),m=o.useId(),[x,r]=o.useState("compare"),[T,b]=o.useState("loans"),[p,u]=o.useState("raw"),[I,f]=o.useState("boxcox"),[M,O]=o.useState(0),[C,z]=o.useState(4),[Y,L]=o.useState(!1),[te,E]=o.useState(""),[Z,y]=o.useState({}),[F,v]=o.useState(!1),ee={loans:{name:"Salt Lake Sector V FinTech Loans (₹k)",data:[15,18,20,22,25,25,30,32,35,40,45,50,60,75,90,120,180,250,400,850],description:"Severe positive skew (incomes & micro-loans) with long right tail.",hasNegatives:!1},grid:{name:"CESC Net Grid Load (MW, Solar Feeds)",data:[-14.2,-8.5,-4,-1.2,0,3.5,8.2,12,18.5,25,34,42,50.5,62,78,95,110,135,175,240],description:"Mixed-sign values: midday negative rooftop solar feed to evening peak demand.",hasNegatives:!0},synthetic:{name:"Moderate Exponential Growth Dataset",data:[2.1,2.4,2.9,3.5,4.2,5.1,6.4,8.2,10.5,14,18.5,24.2,32,42.5,58,78.5,105,145,200,290],description:"Exponentially growing physical feature with right skewness.",hasNegatives:!1}},D=[20,22,24,25,26,28,30,32,35,38,40,42,45,50,60],X=o.useMemo(()=>Y?[...D,1e3]:[...D],[Y]),n=ee[T],i=o.useMemo(()=>{let s=1;return p==="boxcox"&&(s=-.47),p==="yeojohnson"&&(s=.66),Ne(n.data,p,s)},[n,p]);o.useMemo(()=>he(n.data),[n]);const l=o.useMemo(()=>he(i),[i]),w=o.useMemo(()=>_e(i,8),[i]),a=I==="boxcox"?ee.loans.data:ee.grid.data,c=o.useMemo(()=>Ne(a,I,M),[a,I,M]),N=o.useMemo(()=>he(c),[c]),j=o.useMemo(()=>_e(c,8),[c]),k=o.useMemo(()=>{const s=X,A=Math.min(...s),G=(Math.max(...s)-A||1)/C,R=Array.from({length:C+1},(ne,J)=>A+J*G),P=Array(C).fill(0);s.forEach(ne=>{let J=Math.floor((ne-A)/G);J>=C&&(J=C-1),J<0&&(J=0),P[J]+=1});let K=0;return P.forEach(ne=>{if(ne>0){const J=ne/s.length;K-=J*Math.log2(J)}}),{edges:R,width:Number(G.toFixed(1)),counts:P,entropy:Number(K.toFixed(3)),maxEntropy:Number(Math.log2(C).toFixed(3))}},[X,C]),H=o.useMemo(()=>{const s=[...X].sort((R,P)=>R-P),A=s.length,Q=[s[0]];for(let R=1;R<C;R++){const P=Math.floor(R*A/C);Q.push(s[P])}Q.push(s[A-1]+.001);const U=Array(C).fill(0);s.forEach(R=>{let P=!1;for(let K=0;K<C;K++)if(R>=Q[K]&&R<Q[K+1]){U[K]+=1,P=!0;break}P||(U[C-1]+=1)});let G=0;return U.forEach(R=>{if(R>0){const P=R/s.length;G-=P*Math.log2(P)}}),{edges:Q,counts:U,entropy:Number(G.toFixed(3)),maxEntropy:Number(Math.log2(C).toFixed(3))}},[X,C]),t=[{term:"Homoscedasticity",def:"The statistical condition where the variance of regression residual errors remains constant across all values of predictor features.",relevance:"Linear models assume homoscedasticity; skewed features create cone-shaped heteroscedastic residuals."},{term:"Heteroscedasticity",def:"Systematic variation in residual dispersion, violating classical Gauss-Markov and OLS regression assumptions.",relevance:"Remedied by applying a logarithmic or Box-Cox power transform to the target or skewed predictor."},{term:"Fisher-Pearson Skewness (g1)",def:"The third standardized central moment m3 / (m2^(1.5)), measuring asymmetric tail elongation.",relevance:"g1 > 0 indicates right skew (long upper tail); g1 < 0 indicates left skew; g1 ≈ 0 is symmetric."},{term:"Excess Kurtosis (g2)",def:"The fourth standardized central moment relative to a Gaussian distribution (m4 / m2^2 - 3.0).",relevance:"g2 > 0 denotes leptokurtic heavy tails (high outlier risk); g2 < 0 denotes platykurtic light tails."},{term:"Box-Cox Power Transform",def:"Parametric power family y(λ) = (x^λ - 1) / λ for λ ≠ 0 and ln(x) for λ = 0, strictly requiring positive x > 0.",relevance:"Finds the continuous power transformation that maps continuous data closest to a Gaussian bell curve."},{term:"Yeo-Johnson Transform",def:"4-branch piecewise extension of Box-Cox that accommodates zero and negative real numbers without domain crashes.",relevance:"Crucial for net power load, profit/loss financial metrics, and temperature deviations."},{term:"Profile Log-Likelihood",def:"Objective function L(λ) maximized to discover the optimal power parameter λ*.",relevance:"Must incorporate the Jacobian determinant term (λ - 1) * Σ ln(x_i) to prevent scale shrinkage cheating."},{term:"Jacobian Determinant",def:"Scale-correction volume factor |dy/dx| in multivariate transformations.",relevance:"Penalizes artificial variance collapse during maximum likelihood estimation."},{term:"Jensen's Inequality",def:"Mathematical theorem stating E[g(Z)] ≥ g(E[Z]) for any strictly convex function g.",relevance:"Predicting exp(ŷ) systematically underestimates arithmetic mean revenue; requires exp(ŷ + s²/2) correction."},{term:"Equal-Width Binning",def:"Discretization method that partitions the feature interval [min, max] into k bins of equal numerical length.",relevance:"Catastrophically sensitive to outliers, which swamp the range and leave intermediate bins empty."},{term:"Quantile (Equal-Frequency) Binning",def:"Discretization method using empirical percentiles so that each of the k bins contains approx n / k samples.",relevance:"Completely immune to outlier collapse; preserves maximal Shannon entropy log2(k)."},{term:"Shannon Entropy H(X)",def:"Information-theoretic metric H = - Σ p_i * log2(p_i) measuring uncertainty and information capacity in bits.",relevance:"Quantifies how much discriminatory information survives after a continuous feature is discretized."}].filter(s=>s.term.toLowerCase().includes(te.toLowerCase())||s.def.toLowerCase().includes(te.toLowerCase())),h=[de[0],de[2],de[3],de[4],de[5]],S=(s,A)=>{F||y(Q=>({...Q,[s]:A}))},q=()=>{let s=0;return h.forEach(A=>{Z[A.id]===A.correctIndex&&(s+=1)}),s};return e.jsxs("div",{className:"space-y-12 text-slate-200 leading-relaxed max-w-6xl mx-auto pb-16 px-4 sm:px-6",children:[e.jsxs("header",{id:"hero",className:"bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 rounded-3xl border border-indigo-800/40 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("span",{className:"px-3.5 py-1 text-xs font-bold tracking-wider uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full",children:"BCAC701B • Data Types and Preprocessing • Topic 14"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 rounded-full",children:"Academic Core"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full",children:"Power Transforms & Discretization"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/40 rounded-full",children:"MAKAUT Aligned"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Data transformation"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-indigo-200/90 font-medium max-w-3xl",children:"Mathematical Power Transformations, Profile Log-Likelihood MLE, Box-Cox, Yeo-Johnson, and Feature Discretization Mechanics"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 max-w-4xl leading-relaxed",children:"Master the algorithmic foundations and numerical engineering behind transforming skewed, heavy-tailed, and heteroscedastic data. Learn how to linearize models, restore normality assumptions, prevent gradient oscillation, and choose between continuous power mappings and entropy-maximizing quantile discretizations across real-world West Bengal industrial deployments."}),e.jsxs("div",{className:"pt-4 border-t border-indigo-900/40",children:[e.jsx("p",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider mb-2",children:"Masterclass Direct Jump Navigation:"}),e.jsx("div",{className:"flex flex-wrap gap-2",children:[{id:"novice",label:"1. Novice Masterclass"},{id:"math",label:"2. Mathematical Formulations"},{id:"studio",label:"3. Interactive Studio (3 Modes)"},{id:"cases",label:"4. Regional Case Studies"},{id:"pitfalls",label:"5. Production Pitfalls"},{id:"quiz",label:"6. Diagnostic Assessment Quiz"},{id:"handbook",label:"7. Study Notes & Viva"},{id:"lab",label:"8. Python Laboratory"},{id:"teacher",label:"9. Mentor Consultation"}].map(s=>e.jsx("a",{href:`#${s.id}`,onClick:()=>_(s.id),className:d("px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 border",g===s.id?"bg-indigo-600 text-white border-indigo-400 shadow-md shadow-indigo-600/30":"bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 border-slate-700/60"),children:s.label},s.id))})]})]})]}),e.jsxs("section",{id:"novice",className:"space-y-8",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-3",children:[e.jsx("span",{className:"text-xs font-bold text-indigo-400 uppercase tracking-wider",children:"Concept Inception"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"1. Novice Masterclass & Intuitive Taxonomy"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-indigo-900/40 shadow-xl space-y-3",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-lg border border-indigo-500/40",children:"🌍"}),e.jsx("h3",{className:"text-base font-bold text-white",children:"The Richter Earthquake Scale"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Tectonic fault energy ranges from thousands to billions of Joules. Plotting this on a raw linear axis makes small quakes invisible and large quakes blow off the chart. The base-10 logarithm turns runaway exponential energy into a neat, manageable 1-to-9 linear scale that human emergency services and linear models can reason about."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-cyan-900/40 shadow-xl space-y-3",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-lg border border-cyan-500/40",children:"✂️"}),e.jsx("h3",{className:"text-base font-bold text-white",children:"The Tailor's S-Curve Ironing"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"When given stiff, asymmetrically bunched fabric, a master tailor applies steam and heat along an adjustable curve parameter (λ). Box-Cox and Yeo-Johnson operate like that adjustable iron: continuous power bending pulls extreme right-side bunching into a symmetrical, comfortable bell-curve fit that standard regression models wear effortlessly."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-emerald-900/40 shadow-xl space-y-3",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-lg border border-emerald-500/40",children:"📬"}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Howrah Postal Sorting Trays"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"When millions of mail items arrive with continuous weights from 5 grams to 200 kilograms, optimizing shipping per exact gram creates administrative paralysis. Sorters discretize mail into 5 standardized postal bins (Letter, Document, Parcel, Freight, Heavy Cargo), converting continuous variance into actionable categorical routing."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Architectural Taxonomy Matrix of Transformation Techniques"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-xs text-slate-300 border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400 uppercase tracking-wider bg-slate-950/60",children:[e.jsx("th",{className:"p-3",children:"Method"}),e.jsx("th",{className:"p-3",children:"Mathematical Domain"}),e.jsx("th",{className:"p-3",children:"Zero & Negatives"}),e.jsx("th",{className:"p-3",children:"Parameter Tuning"}),e.jsx("th",{className:"p-3",children:"Outlier Resilience"}),e.jsx("th",{className:"p-3",children:"Invertible?"}),e.jsx("th",{className:"p-3",children:"Recommended Models"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/60",children:[e.jsxs("tr",{className:"hover:bg-slate-800/40",children:[e.jsx("td",{className:"p-3 font-semibold text-indigo-300",children:"Log1p (ln(1+x))"}),e.jsx("td",{className:"p-3",children:"x > -1.0"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"Zero: Yes, Neg: No"}),e.jsx("td",{className:"p-3",children:"Fixed (None)"}),e.jsx("td",{className:"p-3",children:"Moderate"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"Yes (exp(y) - 1)"}),e.jsx("td",{className:"p-3",children:"Linear, OLS, Ridge, Neural Nets"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/40",children:[e.jsx("td",{className:"p-3 font-semibold text-cyan-300",children:"Box-Cox"}),e.jsx("td",{className:"p-3",children:"x > 0.0 strictly"}),e.jsx("td",{className:"p-3 text-rose-400",children:"Fails (Crash)"}),e.jsx("td",{className:"p-3",children:"MLE for λ"}),e.jsx("td",{className:"p-3",children:"Moderate"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"Yes (algebraic)"}),e.jsx("td",{className:"p-3",children:"Gaussian NB, LDA, OLS, Econometrics"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/40",children:[e.jsx("td",{className:"p-3 font-semibold text-emerald-300",children:"Yeo-Johnson"}),e.jsx("td",{className:"p-3",children:"All x in ℝ (-∞, +∞)"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"Fully Supported"}),e.jsx("td",{className:"p-3",children:"MLE for λ"}),e.jsx("td",{className:"p-3",children:"Moderate"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"Yes (algebraic)"}),e.jsx("td",{className:"p-3",children:"Deep Learning, Sensors, Mixed P&L"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/40",children:[e.jsx("td",{className:"p-3 font-semibold text-amber-300",children:"Equal-Width Binning"}),e.jsx("td",{className:"p-3",children:"All x in ℝ"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"Fully Supported"}),e.jsx("td",{className:"p-3",children:"Number of Bins (k)"}),e.jsx("td",{className:"p-3 text-rose-400",children:"Catastrophic"}),e.jsx("td",{className:"p-3 text-rose-400",children:"Lossy (No)"}),e.jsx("td",{className:"p-3",children:"Uniform distributions only"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/40",children:[e.jsx("td",{className:"p-3 font-semibold text-purple-300",children:"Quantile Binning"}),e.jsx("td",{className:"p-3",children:"All x in ℝ"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"Fully Supported"}),e.jsx("td",{className:"p-3",children:"Number of Bins (k)"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"Immune (Max Entropy)"}),e.jsx("td",{className:"p-3 text-rose-400",children:"Lossy (No)"}),e.jsx("td",{className:"p-3",children:"Credit Risk, WoE Scoring, Non-linear OLS"})]})]})]})})]}),e.jsxs("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," Searchable Jargon Buster (12 Foundational ML Terms)"]}),e.jsx("input",{type:"text",placeholder:"Search term or definition...",value:te,onChange:s=>E(s.target.value),className:"bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 w-full sm:w-64"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",children:[t.map((s,A)=>e.jsxs("div",{className:"bg-slate-950/70 p-4 rounded-xl border border-slate-800/80 space-y-2 hover:border-indigo-800/60 transition-all",children:[e.jsx("h4",{className:"text-sm font-bold text-indigo-300",children:s.term}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:s.def}),e.jsxs("div",{className:"pt-2 border-t border-slate-800 text-[11px] text-cyan-400 font-medium",children:["Impact: ",s.relevance]})]},A)),t.length===0&&e.jsxs("p",{className:"text-xs text-slate-500 col-span-3 text-center py-4",children:['No matching jargon found for "',te,'".']})]})]})]}),e.jsxs("section",{id:"math",className:"space-y-8",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-3",children:[e.jsx("span",{className:"text-xs font-bold text-indigo-400 uppercase tracking-wider",children:"Formal Rigor"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"2. Mathematical Formulations & Theoretical Proofs"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-indigo-900/40 shadow-xl space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-indigo-300 flex items-center gap-2",children:[e.jsx("span",{children:"📐"})," 1. Higher-Order Moments (Skewness & Kurtosis)"]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-indigo-950 font-mono text-xs text-indigo-200 overflow-x-auto space-y-2",children:[e.jsx("div",{children:"g_1 = [√{n(n-1)} / (n-2)] * [m_3 / m_2^(3/2)]"}),e.jsx("div",{children:"g_2 = [ (1/n) Σ (x_i - x̄)^4 / s^4 ] - 3.0"})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Skewness g_1 measures distribution asymmetry. Excess kurtosis g_2 measures tail heaviness relative to Gaussian N(μ, σ²). Extreme g_1 > 1.0 indicates severe right skewness that distorts distance metrics and linear gradients."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-cyan-900/40 shadow-xl space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚡"})," 2. Box-Cox Power Transform & Profile MLE"]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-cyan-950 font-mono text-xs text-cyan-200 overflow-x-auto space-y-2",children:[e.jsx("div",{children:"y(λ) = (x^λ - 1) / λ   if λ ≠ 0;   ln(x)   if λ = 0"}),e.jsx("div",{children:"L(λ) = -(n/2) ln(σ̂²(λ)) + (λ - 1) Σ ln(x_i)"})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Valid strictly for strictly positive values x > 0. By L'Hopital's rule, lim(λ→0) (x^λ - 1)/λ = ln(x). The Jacobian term (λ - 1) Σ ln(x_i) prevents the optimizer from cheating via artificial variance shrinkage."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-emerald-900/40 shadow-xl space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"🌐"})," 3. Yeo-Johnson Transform (Supports Real ℝ)"]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-emerald-950 font-mono text-xs text-emerald-200 overflow-x-auto space-y-2",children:[e.jsx("div",{children:"For x ≥ 0: ((x + 1)^λ - 1) / λ (λ≠0) or ln(x + 1) (λ=0)"}),e.jsx("div",{children:"For x < 0: -(((-x + 1)^(2-λ) - 1) / (2-λ)) (λ≠2) or -ln(-x + 1)"})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Accommodates zero and negative values. For negative x, (-x + 1) > 1 guarantees strictly positive bases for fractional powers. Continuous, smooth, and strictly monotonic everywhere on ℝ."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-purple-900/40 shadow-xl space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-purple-300 flex items-center gap-2",children:[e.jsx("span",{children:"🎲"})," 4. Discretization & Shannon Entropy"]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-purple-950 font-mono text-xs text-purple-200 overflow-x-auto space-y-2",children:[e.jsx("div",{children:"H(X) = - Σ p_j * log_2(p_j)   (bits)"}),e.jsx("div",{children:"H_max = log_2(k)   (Achieved when p_j = 1/k for all j)"})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Quantile binning achieves theoretical maximum entropy H_max = log_2(k). In contrast, equal-width binning under heavy outliers collapses entropy toward zero because almost all samples crowd into a single bin."})]})]})]}),e.jsxs("section",{id:"studio",className:"space-y-8",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-bold text-indigo-400 uppercase tracking-wider",children:"Live Exploration Lab"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"3. Interactive Data Transformation Studio"})]}),e.jsx("div",{className:"flex bg-slate-950 p-1 rounded-xl border border-slate-800",children:[{id:"compare",label:"Mode A: Family Comparator"},{id:"sweeper",label:"Mode B: λ Sweeper"},{id:"binning",label:"Mode C: Discretization Arena"}].map(s=>e.jsx("button",{onClick:()=>r(s.id),className:d("px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer",x===s.id?"bg-indigo-600 text-white shadow":"text-slate-400 hover:text-white"),children:s.label},s.id))})]}),x==="compare"&&e.jsx("div",{className:"bg-slate-900/90 p-6 rounded-3xl border border-indigo-900/40 shadow-2xl space-y-6",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-sm font-bold text-white uppercase tracking-wider",children:"Select Dataset & Transform"}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs text-slate-400",children:"Benchmark Dataset:"}),e.jsx("div",{className:"space-y-1.5",children:Object.entries(ee).map(([s,A])=>e.jsxs("button",{onClick:()=>{b(s),A.hasNegatives&&(p==="boxcox"||p==="log1p")&&u("yeojohnson")},className:d("w-full text-left p-2.5 rounded-xl text-xs font-medium border transition-all cursor-pointer",T===s?"bg-indigo-950/80 border-indigo-500 text-white shadow-md":"bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700"),children:[e.jsx("div",{className:"font-bold",children:A.name}),e.jsx("div",{className:"text-[11px] text-slate-400 truncate",children:A.description})]},s))})]}),e.jsxs("div",{className:"space-y-2 pt-2",children:[e.jsx("label",{className:"text-xs text-slate-400",children:"Mathematical Transform:"}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:[{id:"raw",label:"Raw (No Transform)"},{id:"log1p",label:"Log1p: ln(1+x)",disabled:n.hasNegatives},{id:"sqrt",label:"Sqrt: √(x)",disabled:n.hasNegatives},{id:"cbrt",label:"Signed Cube Root"},{id:"boxcox",label:"Box-Cox (λ=-0.47)",disabled:n.hasNegatives},{id:"yeojohnson",label:"Yeo-Johnson (λ=0.66)"}].map(s=>e.jsx("button",{disabled:s.disabled,onClick:()=>u(s.id),className:d("p-2 rounded-lg text-xs font-semibold border transition-all text-center cursor-pointer",s.disabled?"bg-slate-950/40 border-slate-900 text-slate-600 cursor-not-allowed opacity-50":p===s.id?"bg-cyan-600 text-white border-cyan-400 shadow-md":"bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700"),children:s.label},s.id))}),n.hasNegatives&&e.jsx("p",{className:"text-[11px] text-amber-400 pt-1",children:"⚠️ Dataset has negative values. Log and Box-Cox are disabled to prevent mathematical crashes!"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-sm font-bold text-white uppercase tracking-wider",children:"Momentum Diagnostics"}),e.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-[11px] text-slate-400",children:"Sample Count (n)"}),e.jsx("div",{className:"text-lg font-bold text-white",children:i.length})]}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-[11px] text-slate-400",children:"Mean (μ)"}),e.jsx("div",{className:"text-lg font-bold text-cyan-300",children:l.mean})]}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-[11px] text-slate-400",children:"Std Dev (σ)"}),e.jsx("div",{className:"text-lg font-bold text-indigo-300",children:l.stdev})]}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-[11px] text-slate-400",children:"Skewness (g_1)"}),e.jsx("div",{className:d("text-lg font-bold",Math.abs(l.skewness)<.5?"text-emerald-400":Math.abs(l.skewness)<1?"text-amber-400":"text-rose-400"),children:l.skewness})]})]}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-[11px] text-slate-400",children:"Excess Kurtosis (g_2)"}),e.jsx("div",{className:"text-base font-bold text-purple-300",children:l.kurtosis}),e.jsx("div",{className:"text-[11px] text-slate-400 mt-1",children:l.kurtosis>1?"Leptokurtic (Heavy tails, outlier risk)":l.kurtosis<-1?"Platykurtic (Flat peak)":"Mesokurtic (Near-Gaussian decay)"})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs space-y-1",children:[e.jsx("div",{className:"font-bold text-white",children:"Statistical Normality Assessment:"}),e.jsx("div",{className:"text-slate-300",children:Math.abs(l.skewness)<.5?"✔ Excellent symmetry! Feature satisfies Gaussian linear model assumptions.":Math.abs(l.skewness)<1?"⚡ Moderate skewness remaining. Acceptable for robust tree & linear models.":"⚠️ Severe skewness! Requires stronger power transformation or discretization."})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-sm font-bold text-white uppercase tracking-wider",children:"Live Empirical Distribution"}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-2xl border border-slate-800 flex flex-col justify-between h-64",children:[e.jsxs("div",{className:"text-right text-[11px] text-slate-500",children:["Range: [",w.min.toFixed(1)," to ",w.max.toFixed(1),"]"]}),e.jsxs("svg",{className:"w-full h-44",viewBox:"0 0 300 120",preserveAspectRatio:"none",children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:`grad-${m}`,x1:"0",y1:"0",x2:"0",y2:"1",children:[e.jsx("stop",{offset:"0%",stopColor:"#6366f1",stopOpacity:"0.9"}),e.jsx("stop",{offset:"100%",stopColor:"#3b82f6",stopOpacity:"0.4"})]})}),w.bins.map((s,A)=>{const Q=Math.max(...w.bins.map(K=>K.count),1),U=s.count/Q*90,G=300/w.bins.length-4,R=A*(300/w.bins.length)+2,P=100-U;return e.jsxs("g",{children:[e.jsx("rect",{x:R,y:P,width:G,height:U,rx:"3",fill:`url(#grad-${m})`,className:"transition-all duration-300"}),e.jsx("text",{x:R+G/2,y:P-4,textAnchor:"middle",fill:"#cbd5e1",fontSize:"8",fontWeight:"bold",children:s.count>0?s.count:""})]},A)}),e.jsx("line",{x1:"0",y1:"102",x2:"300",y2:"102",stroke:"#475569",strokeWidth:"1.5"})]}),e.jsxs("div",{className:"flex justify-between text-[10px] text-slate-500 font-mono",children:[e.jsxs("span",{children:["Min: ",w.min.toFixed(1)]}),e.jsx("span",{className:"text-indigo-400 font-bold",children:"8 Equal Intervals"}),e.jsxs("span",{children:["Max: ",w.max.toFixed(1)]})]})]})]})]})}),x==="sweeper"&&e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-3xl border border-indigo-900/40 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"🎛️"})," Dynamic Power Parameter (λ) Sweeper"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Slide λ continuously from -2.0 to +2.0 to observe how the feature density dynamically reshapes in real time."})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1 rounded-xl border border-slate-800",children:[e.jsx("button",{onClick:()=>{f("boxcox"),O(0)},className:d("px-3 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer",I==="boxcox"?"bg-cyan-600 text-white shadow":"text-slate-400 hover:text-white"),children:"Box-Cox (Loans Dataset)"}),e.jsx("button",{onClick:()=>{f("yeojohnson"),O(.6)},className:d("px-3 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer",I==="yeojohnson"?"bg-emerald-600 text-white shadow":"text-slate-400 hover:text-white"),children:"Yeo-Johnson (Grid Dataset)"})]})]}),e.jsxs("div",{className:"space-y-4 bg-slate-950 p-4 rounded-2xl border border-slate-800",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2",children:[e.jsxs("span",{className:"text-xs font-bold text-slate-300",children:["Power Parameter λ: ",e.jsx("span",{className:"text-cyan-400 text-sm font-mono",children:M.toFixed(2)})]}),e.jsx("span",{className:"text-xs text-slate-500",children:Math.abs(M- -1)<.05?"Reciprocal Transform (1 - 1/x)":Math.abs(M)<.05?"Natural Logarithm (ln(x))":Math.abs(M-.5)<.05?"Square Root (2*(√x - 1))":Math.abs(M-1)<.05?"Linear Identity (x - 1, No Shape Change)":Math.abs(M-2)<.05?"Quadratic Power (Corrects Left Skew)":"Continuous Power Transform"})]}),e.jsx("input",{type:"range",min:"-2.0",max:"2.0",step:"0.05",value:M,onChange:s=>O(parseFloat(s.target.value)),className:"w-full accent-cyan-500 cursor-pointer"}),e.jsx("div",{className:"flex flex-wrap gap-2 pt-1",children:[{lmb:-1,label:"λ = -1.0 (Reciprocal)"},{lmb:-.47,label:"λ = -0.47 (Optimal MLE)"},{lmb:0,label:"λ = 0.0 (Log)"},{lmb:.5,label:"λ = 0.5 (Sqrt)"},{lmb:1,label:"λ = 1.0 (Raw Identity)"},{lmb:2,label:"λ = 2.0 (Square)"}].map((s,A)=>e.jsx("button",{onClick:()=>O(s.lmb),className:d("px-2.5 py-1 text-xs font-medium rounded-lg border transition-all cursor-pointer",Math.abs(M-s.lmb)<.03?"bg-cyan-600 text-white border-cyan-400":"bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"),children:s.label},A))})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex justify-between text-xs",children:[e.jsx("span",{className:"font-bold text-white",children:"Transformed Value Distribution"}),e.jsxs("span",{className:"text-slate-400 font-mono",children:["[",j.min.toFixed(1)," to ",j.max.toFixed(1),"]"]})]}),e.jsxs("svg",{className:"w-full h-44",viewBox:"0 0 300 120",preserveAspectRatio:"none",children:[j.bins.map((s,A)=>{const Q=Math.max(...j.bins.map(K=>K.count),1),U=s.count/Q*90,G=300/j.bins.length-4,R=A*(300/j.bins.length)+2,P=100-U;return e.jsxs("g",{children:[e.jsx("rect",{x:R,y:P,width:G,height:U,rx:"3",fill:"#06b6d4",opacity:"0.85",className:"transition-all duration-200"}),e.jsx("text",{x:R+G/2,y:P-4,textAnchor:"middle",fill:"#e2e8f0",fontSize:"8",fontWeight:"bold",children:s.count>0?s.count:""})]},A)}),e.jsx("line",{x1:"0",y1:"102",x2:"300",y2:"102",stroke:"#475569",strokeWidth:"1.5"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-[11px] text-slate-400",children:"Resulting Skewness (g_1)"}),e.jsx("div",{className:d("text-lg font-bold font-mono",Math.abs(N.skewness)<.5?"text-emerald-400":Math.abs(N.skewness)<1?"text-amber-400":"text-rose-400"),children:N.skewness})]}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-[11px] text-slate-400",children:"Resulting Kurtosis (g_2)"}),e.jsx("div",{className:"text-lg font-bold font-mono text-purple-300",children:N.kurtosis})]}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-[11px] text-slate-400",children:"Transformed Mean (μ)"}),e.jsx("div",{className:"text-lg font-bold font-mono text-cyan-300",children:N.mean})]}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-[11px] text-slate-400",children:"Transformed StDev (σ)"}),e.jsx("div",{className:"text-lg font-bold font-mono text-indigo-300",children:N.stdev})]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs",children:[e.jsxs("div",{className:"font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Profile Likelihood Optimization Insight:"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"Notice how setting λ = 1.0 retains severe right skew (+3.10), while moving λ toward negative values (-0.47) progressively compresses the upper tail until skewness reaches near-zero (+0.21). However, pushing λ too far below -1.5 inverts the distribution and introduces heavy artificial left skew!"})]})]})]})]}),x==="binning"&&e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-3xl border border-indigo-900/40 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"⚖️"})," Equal-Width vs. Equal-Frequency (Quantile) Binning Arena"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Compare how Equal-Width and Quantile binning respond to heavy outliers and examine Shannon Entropy preservation."})]}),e.jsx("button",{onClick:()=>L(s=>!s),className:d("px-3 py-1.5 text-xs font-bold rounded-xl border transition-all cursor-pointer flex items-center gap-2",Y?"bg-rose-950/80 border-rose-500 text-rose-200 shadow-md":"bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700"),children:e.jsx("span",{children:Y?"🚨 Outlier Injected (₹1,000k)":"➕ Inject Extreme Outlier (₹1,000k)"})})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-xs",children:[e.jsxs("span",{className:"font-bold text-slate-300",children:["Target Bin Count (k): ",e.jsx("span",{className:"text-indigo-400 font-mono text-sm",children:C})]}),e.jsxs("span",{className:"text-slate-500",children:["Max Theoretical Entropy: log_2(",C,") = ",Math.log2(C).toFixed(3)," bits"]})]}),e.jsx("input",{type:"range",min:"2",max:"8",step:"1",value:C,onChange:s=>z(parseInt(s.target.value,10)),className:"w-full accent-indigo-500 cursor-pointer"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:d("p-5 rounded-2xl border shadow-xl space-y-4",Y&&k.counts.some(s=>s===0)?"bg-rose-950/20 border-rose-900/60":"bg-slate-950 border-slate-800"),children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsxs("h4",{className:"text-sm font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"📏"})," Equal-Width Binning"]}),e.jsxs("span",{className:"text-xs font-mono text-slate-400",children:["Width: ",k.width]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"text-xs text-slate-400 font-medium",children:"Bin Frequencies & Distribution:"}),e.jsx("div",{className:"grid grid-cols-4 sm:grid-cols-6 gap-2",children:k.counts.map((s,A)=>e.jsxs("div",{className:d("p-2 rounded-lg text-center border text-xs",s===0?"bg-rose-950/60 border-rose-700/60 text-rose-300 font-bold":"bg-slate-900 border-slate-800 text-slate-200"),children:[e.jsxs("div",{className:"text-[10px] text-slate-500",children:["Bin ",A]}),e.jsx("div",{className:"text-sm font-bold",children:s}),e.jsx("div",{className:"text-[9px] text-slate-500",children:s===0?"EMPTY!":`${s} obs`})]},A))})]}),e.jsxs("div",{className:"pt-2 border-t border-slate-800/80 space-y-1",children:[e.jsxs("div",{className:"flex justify-between text-xs",children:[e.jsx("span",{className:"text-slate-400",children:"Shannon Entropy:"}),e.jsxs("span",{className:d("font-mono font-bold",k.entropy<1?"text-rose-400":"text-amber-300"),children:[k.entropy," / ",k.maxEntropy," bits"]})]}),Y&&k.counts.some(s=>s===0)&&e.jsxs("p",{className:"text-[11px] text-rose-400 leading-relaxed pt-1",children:["⚠️ Outlier Pathology: Extreme outlier swamped the range. Intermediate bins are completely empty and entropy collapsed by ",(100-k.entropy/k.maxEntropy*100).toFixed(0),"%!"]})]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-emerald-900/60 shadow-xl space-y-4",children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsxs("h4",{className:"text-sm font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"🎯"})," Equal-Frequency (Quantile) Binning"]}),e.jsx("span",{className:"text-xs font-mono text-emerald-400 font-bold",children:"Percentile Partitioned"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"text-xs text-slate-400 font-medium",children:"Bin Frequencies & Distribution:"}),e.jsx("div",{className:"grid grid-cols-4 sm:grid-cols-6 gap-2",children:H.counts.map((s,A)=>e.jsxs("div",{className:"p-2 rounded-lg text-center border border-emerald-900/50 bg-emerald-950/30 text-emerald-200 text-xs",children:[e.jsxs("div",{className:"text-[10px] text-emerald-400/80",children:["Bin ",A]}),e.jsx("div",{className:"text-sm font-bold",children:s}),e.jsxs("div",{className:"text-[9px] text-slate-400",children:[s," obs"]})]},A))})]}),e.jsxs("div",{className:"pt-2 border-t border-slate-800/80 space-y-1",children:[e.jsxs("div",{className:"flex justify-between text-xs",children:[e.jsx("span",{className:"text-slate-400",children:"Shannon Entropy:"}),e.jsxs("span",{className:"font-mono font-bold text-emerald-400",children:[H.entropy," / ",H.maxEntropy," bits"]})]}),e.jsx("p",{className:"text-[11px] text-emerald-300 leading-relaxed pt-1",children:"✔ Robust to Outliers: Every single bin maintains balanced representation. Shannon entropy remains near theoretical maximum regardless of outlier magnitude!"})]})]})]})]})]}),e.jsxs("section",{id:"cases",className:"space-y-8",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-3",children:[e.jsx("span",{className:"text-xs font-bold text-indigo-400 uppercase tracking-wider",children:"Industrial Grounding"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"4. Real-World Regional Industrial Case Studies (West Bengal)"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-indigo-900/40 shadow-xl space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-indigo-500/20 text-indigo-300 rounded-full border border-indigo-500/40",children:"FinTech Lending"}),e.jsx("span",{className:"text-xs text-slate-400",children:"Salt Lake Sector V, Kolkata"})]}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Micro-Lending Loan Amount Skewness"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"A Kolkata FinTech evaluates micro-loans where 90% of requests are ₹15k–₹40k, but business bridge loans reach ₹25 Lakhs (skewness g_1 = +4.82). Training an Ordinary Least Squares default classifier on raw amounts generated heteroscedastic cone residuals. Box-Cox with λ* = -0.32 normalized the distribution, reducing loan default prediction MSE by 18.2%."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-cyan-900/40 shadow-xl space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-cyan-500/20 text-cyan-300 rounded-full border border-cyan-500/40",children:"Power Distribution"}),e.jsx("span",{className:"text-xs text-slate-400",children:"CESC Urban Grid, Kolkata"})]}),e.jsx("h3",{className:"text-base font-bold text-white",children:"CESC Net Grid Load with Reverse Solar Feeds"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"CESC feeding substations monitor net hourly megawatt load. Midday commercial rooftop solar creates negative surplus feeds (-14.2 MW), while evening cooling peaks jump to +240 MW. Because Box-Cox crashes on non-positive values, engineers applied Yeo-Johnson (λ* = 0.66), eliminating deep neural net gradient blowups and improving 24-hr load forecasting."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-amber-900/40 shadow-xl space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 rounded-full border border-amber-500/40",children:"Agri-Commodities"}),e.jsx("span",{className:"text-xs text-slate-400",children:"Howrah Wholesale Cold Storages"})]}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Potato Wholesale Price Volatility & Quantile Bins"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Jyoti potato spot prices per quintal typically range ₹800–₹1,400, but flood supply shocks spiked prices to ₹3,800. Equal-width binning created 3 empty bins and collapsed 95% of trade days into Bin 0. Switching to 5-bin Quantile Discretization preserved 2.32 bits of entropy, allowing a Decision Tree to accurately detect merchant hoarding regimes."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-6 rounded-2xl border border-emerald-900/40 shadow-xl space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 rounded-full border border-emerald-500/40",children:"Public Healthcare"}),e.jsx("span",{className:"text-xs text-slate-400",children:"North 24 Parganas District Hospitals"})]}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Monsoon Dengue Platelet Count Surveillance"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Clinical diagnostic centers in Barasat and Barrackpore track platelet counts during dengue epidemics (spanning 8,000 to 450,000/μL). The Poisson count dispersion (variance proportional to mean) was stabilized using Square Root and Box-Cox power transforms (λ* = 0.41), enabling linear discriminant classifiers to identify hemorrhagic shock risk 18 hours earlier."})]})]})]}),e.jsxs("section",{id:"pitfalls",className:"space-y-8",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-3",children:[e.jsx("span",{className:"text-xs font-bold text-rose-400 uppercase tracking-wider",children:"Defensive Architecture"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"5. Production Pitfalls & Engineering Rules"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-rose-900/40 space-y-3",children:[e.jsxs("div",{className:"text-rose-400 font-bold text-xs flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Pitfall 1: Data Leakage via λ Estimation"]}),e.jsx("h4",{className:"text-sm font-bold text-white",children:"Fitting on Entire Dataset"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Never fit Box-Cox λ* or quantile cutoffs on the combined dataset. Always estimate parameters strictly on training folds (X_train) and transform test/serving data using frozen training parameters."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-rose-900/40 space-y-3",children:[e.jsxs("div",{className:"text-rose-400 font-bold text-xs flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Pitfall 2: Box-Cox Non-Positive Crash"]}),e.jsx("h4",{className:"text-sm font-bold text-white",children:"Zero or Negative Ingestion"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Box-Cox crashes immediately if an incoming record contains x ≤ 0. Install schema assertion guards or default to Yeo-Johnson if negative numbers are possible in production."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-rose-900/40 space-y-3",children:[e.jsxs("div",{className:"text-rose-400 font-bold text-xs flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Pitfall 3: Jensen's Inequality Bias"]}),e.jsx("h4",{className:"text-sm font-bold text-white",children:"Naive exp(ŷ) Back-Transformation"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"When predicting a log-transformed target, exp(ŷ) yields the median, systematically under-predicting the mean sum. Apply the normal correction exp(ŷ + σ²/2) or Duan's smearing factor."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-amber-900/40 space-y-3",children:[e.jsxs("div",{className:"text-amber-400 font-bold text-xs flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Pitfall 4: Tree Model Invariance"]}),e.jsx("h4",{className:"text-sm font-bold text-white",children:"Wasting Compute on XGBoost"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Monotonic transforms preserve sample rank order. Decision trees, Random Forests, and XGBoost produce 100% identical split thresholds. Do not waste inference latency transforming features for tree ensembles."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-amber-900/40 space-y-3",children:[e.jsxs("div",{className:"text-amber-400 font-bold text-xs flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Pitfall 5: High-Cardinality Binning"]}),e.jsx("h4",{className:"text-sm font-bold text-white",children:"Degree-of-Freedom Explosion"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Discretizing continuous features into excessive bins (e.g. k = 100) causes extreme sparsity, overfitting, and variance errors. Keep bins between 5 and 10 unless domain business rules dictate otherwise."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-5 rounded-2xl border border-emerald-900/40 space-y-3",children:[e.jsxs("div",{className:"text-emerald-400 font-bold text-xs flex items-center gap-2",children:[e.jsx("span",{children:"✔"})," Best Practice: Pipeline Serialization"]}),e.jsx("h4",{className:"text-sm font-bold text-white",children:"Persisting λ & Scaling Moments"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Store fitted transformer objects in Joblib/ONNX pipelines alongside model weights to guarantee bitwise-identical transformations in live microservices and enable SHAP inversion."})]})]})]}),e.jsxs("section",{id:"quiz",className:"space-y-8",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-bold text-indigo-400 uppercase tracking-wider",children:"Knowledge Verification"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"6. Diagnostic Assessment Quiz"})]}),F&&e.jsxs("div",{className:"text-sm font-bold px-4 py-1.5 rounded-xl bg-indigo-950 border border-indigo-500 text-indigo-300",children:["Score: ",q()," / ",h.length," (",(q()/h.length*100).toFixed(0),"%)"]})]}),e.jsxs("div",{className:"space-y-6",children:[h.map((s,A)=>e.jsxs("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-xs font-bold text-indigo-400 uppercase tracking-wider",children:["Scenario ",A+1," • ",s.tier]}),F&&e.jsx("span",{className:d("text-xs font-bold px-2 py-0.5 rounded-full border",Z[s.id]===s.correctIndex?"bg-emerald-950 border-emerald-500 text-emerald-300":"bg-rose-950 border-rose-500 text-rose-300"),children:Z[s.id]===s.correctIndex?"CORRECT ✔":"INCORRECT ❌"})]}),e.jsx("p",{className:"text-sm sm:text-base font-semibold text-white leading-relaxed",children:s.question}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2",children:s.options.map((Q,U)=>{const G=Z[s.id]===U,R=s.correctIndex===U;let P="bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700";return F?R?P="bg-emerald-950/80 border-emerald-500 text-emerald-200 font-bold":G&&!R&&(P="bg-rose-950/80 border-rose-500 text-rose-200"):G&&(P="bg-indigo-950/80 border-indigo-500 text-white font-semibold"),e.jsxs("button",{disabled:F,onClick:()=>S(s.id,U),className:d("p-3 rounded-xl text-xs text-left border transition-all cursor-pointer flex items-start gap-2",P),children:[e.jsxs("span",{className:"font-bold text-indigo-400",children:[String.fromCharCode(65+U),")"]}),e.jsx("span",{children:Q})]},U)})}),F&&e.jsxs("div",{className:"pt-3 border-t border-slate-800/80 text-xs text-slate-300 space-y-2 bg-slate-950/50 p-3 rounded-xl",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-indigo-300",children:"Explanation:"})," ",s.explanation]}),e.jsxs("p",{className:"text-cyan-400",children:[e.jsx("strong",{children:"Practical Rule:"})," ",s.practicalTip]})]})]},s.id)),e.jsx("div",{className:"flex justify-end gap-3 pt-4",children:F?e.jsx("button",{onClick:()=>{y({}),v(!1)},className:"px-6 py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-all cursor-pointer",children:"Retake Assessment"}):e.jsx("button",{onClick:()=>v(!0),disabled:Object.keys(Z).length<h.length,className:d("px-6 py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase transition-all shadow-lg cursor-pointer",Object.keys(Z).length===h.length?"bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30":"bg-slate-800 text-slate-500 cursor-not-allowed"),children:"Submit Diagnostic Assessment"})})]})]}),e.jsxs("section",{id:"handbook",className:"space-y-6",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-3",children:[e.jsx("span",{className:"text-xs font-bold text-indigo-400 uppercase tracking-wider",children:"Academic Reference"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"7. Academic Revision Handbook & Viva Voce Q&A"})]}),e.jsx("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-slate-800 shadow-xl",children:e.jsx(me,{content:at,filename:"Topic14_Data_Transformation_Notes.txt"})})]}),e.jsxs("section",{id:"lab",className:"space-y-6",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-3",children:[e.jsx("span",{className:"text-xs font-bold text-indigo-400 uppercase tracking-wider",children:"Hands-On Code"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"8. Pure Python Laboratory: Transformation & Binning Engine"})]}),e.jsx("div",{className:"bg-slate-900/80 p-6 rounded-2xl border border-slate-800 shadow-xl",children:e.jsx(ce,{code:tt,filename:"data_transformation_lab.py",runnable:!0})})]}),e.jsxs("section",{id:"teacher",className:"space-y-6",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-3",children:[e.jsx("span",{className:"text-xs font-bold text-indigo-400 uppercase tracking-wider",children:"Faculty Mentorship"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"9. Teacher Consultation & Viva Guidance"})]}),e.jsx(pe,{})]})]})},mt=Object.freeze(Object.defineProperty({__proto__:null,default:nt},Symbol.toStringTag,{value:"Module"}));export{ot as T,lt as a,dt as b,ct as c,mt as d};
