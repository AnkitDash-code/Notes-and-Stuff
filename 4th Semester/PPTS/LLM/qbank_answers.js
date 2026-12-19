const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, HeadingLevel, BorderStyle, WidthType, ShadingType, LevelFormat
} = require('docx');
const fs = require('fs');
const path = require('path');

// ─── Helpers ───────────────────────────────────────────────────────────────
const B = (style, size, color) => ({ style: BorderStyle.SINGLE, size: size || 1, color: color || "CCCCCC" });
const borders = (c) => { const b = B(c); return { top: b, bottom: b, left: b, right: b }; };
const thBorders = () => { const b = B(null, 2, "1F3864"); return { top: b, bottom: b, left: b, right: b }; };

function p(children, opts = {}) {
  return new Paragraph({ children, spacing: { before: opts.before || 60, after: opts.after || 60 }, ...opts });
}
function t(text, opts = {}) { return new TextRun({ text, size: opts.size || 22, ...opts }); }
function divider() {
  return new Paragraph({
    spacing: { before: 200, after: 200 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "2E5797", space: 1 } },
    children: [t("")]
  });
}
function sectionTitle(text) {
  return new Paragraph({
    spacing: { before: 400, after: 140 },
    children: [t(text, { bold: true, size: 30, color: "1F3864" })]
  });
}
function qHeader(num, marks, text) {
  return new Paragraph({
    spacing: { before: 240, after: 80 },
    children: [
      t(`Q${num}. `, { bold: true, size: 24, color: "C00000" }),
      t(`[${marks} Marks]  `, { bold: true, size: 22, color: "7030A0" }),
      t(text, { bold: true, size: 22 })
    ]
  });
}
function ansHeader() {
  return new Paragraph({
    spacing: { before: 160, after: 60 },
    shading: { fill: "E2EFDA", type: ShadingType.CLEAR },
    children: [t("ANSWER (as per PPT):", { bold: true, size: 20, color: "375623" })]
  });
}
function ans(text, opts = {}) {
  return new Paragraph({
    spacing: { before: opts.before || 60, after: opts.after || 60 },
    indent: opts.indent ? { left: 360 } : undefined,
    children: [t(text, { size: 20, color: "1A1A1A", ...opts })]
  });
}
function ansBold(label, rest) {
  return new Paragraph({
    spacing: { before: 60, after: 60 },
    indent: { left: 360 },
    children: [
      t(label, { bold: true, size: 20, color: "1F3864" }),
      t(rest, { size: 20, color: "1A1A1A" })
    ]
  });
}
function bullet(text, indent = 360) {
  return new Paragraph({
    spacing: { before: 40, after: 40 },
    indent: { left: indent, hanging: 200 },
    children: [t("\u2022  " + text, { size: 20, color: "1A1A1A" })]
  });
}
function sub_bullet(text) { return bullet(text, 580); }
function formula(text) {
  return new Paragraph({
    spacing: { before: 80, after: 80 },
    indent: { left: 480 },
    children: [t(text, { size: 20, bold: true, color: "843C0C", font: "Courier New" })]
  });
}
function tableRow(cells, isHeader = false) {
  return new TableRow({
    children: cells.map((c, i) => new TableCell({
      borders: isHeader ? thBorders() : borders(),
      shading: isHeader
        ? { fill: "1F3864", type: ShadingType.CLEAR }
        : (i === 0 ? { fill: "EEF3FB", type: ShadingType.CLEAR } : undefined),
      margins: { top: 80, bottom: 80, left: 120, right: 120 },
      children: [new Paragraph({
        children: [t(c, { size: isHeader ? 20 : 19, bold: isHeader, color: isHeader ? "FFFFFF" : "000000" })]
      })]
    }))
  });
}
function makeTable(headers, rows, widths) {
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: widths,
    rows: [tableRow(headers, true), ...rows.map(r => tableRow(r))]
  });
}
function noteBox(text) {
  return new Paragraph({
    spacing: { before: 100, after: 100 },
    indent: { left: 360 },
    border: { left: { style: BorderStyle.SINGLE, size: 10, color: "7030A0", space: 4 } },
    children: [t(text, { italics: true, size: 19, color: "5C2D91" })]
  });
}

// ─── Document ──────────────────────────────────────────────────────────────
const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 22 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 30, bold: true, font: "Arial", color: "1F3864" },
        paragraph: { spacing: { before: 360, after: 120 }, outlineLevel: 0 } },
    ]
  },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
    children: [

      // ── Cover ──
      p([t("DS357 – Large Language Models", { bold: true, size: 36, color: "1F3864" })], { alignment: AlignmentType.CENTER, before: 0, after: 80 }),
      p([t("End-Semester Question Bank with Answers", { bold: true, size: 28, color: "2E5797" })], { alignment: AlignmentType.CENTER, before: 0, after: 80 }),
      p([t("IIIT Dharwad  |  B.Tech 6th Sem + GenAI Minor  |  Answers based on Jan–April 2026 PPT slides", { size: 19, color: "595959", italics: true })], { alignment: AlignmentType.CENTER, before: 0, after: 300 }),
      divider(),

      // ══════════════════════════════════════════════════════════════════
      //  SECTION 1 — BERT
      // ══════════════════════════════════════════════════════════════════
      sectionTitle("SECTION 1 — BERT (Encoder-Only Models)"),

      // Q1
      qHeader(1, "4", "Draw the BERT model architecture. Explain the two pre-training tasks: MLM and NSP. For MLM, apply the 80-10-10 rule with an example."),
      ansHeader(),
      ansBold("BERT Architecture: ", "Encoder-only Transformer. Input = [CLS] + Sentence A + [SEP] + Sentence B + [SEP]. Three embeddings are added: Token Embedding + Positional Embedding + Segment Embedding (EA for Sent-A, EB for Sent-B). Output: contextual embedding for every token. The [CLS] token's output is used for sentence-level tasks."),
      p([t("Pre-training Task 1 — Masked Language Model (MLM):", { bold: true, size: 20, color: "1F3864" })], { before: 100, after: 40 }),
      bullet("BERT randomly selects 15% of tokens in each input sequence for masking."),
      bullet("The 80-10-10 rule is applied to each selected token:"),
      sub_bullet("80% → replace with [MASK] token"),
      sub_bullet("10% → replace with a random token from vocabulary"),
      sub_bullet("10% → keep unchanged"),
      bullet("Task: predict the original token at every masked position."),
      bullet("Loss is computed only at masked positions (-100 label for unmasked positions, which are ignored in loss)."),
      p([t("Example (from PPT):", { bold: true, size: 20, color: "1F3864" })], { before: 100, after: 40 }),
      ans('Original: "The sun rises in the east" → Tokenized: [CLS, the, sun, rises, in, the, east, SEP] → 8 tokens'),
      ans("15% of 8 ≈ 1 token to mask → select 'rises'"),
      ans("Case 1: rand = 0.72 → 0.72 ≤ 0.8 → replace with [MASK] → [CLS, the, sun, [MASK], in, the, east, SEP]"),
      ans("Case 2: rand = 0.88 → 0.8 < 0.88 ≤ 0.9 → replace with random word (e.g., 'sets') → [CLS, the, sun, sets, in, the, east, SEP]"),
      ans("Case 3: rand = 0.93 → 0.9 < 0.93 ≤ 1.0 → keep unchanged → [CLS, the, sun, rises, in, the, east, SEP]"),
      p([t("Pre-training Task 2 — Next Sentence Prediction (NSP):", { bold: true, size: 20, color: "1F3864" })], { before: 100, after: 40 }),
      bullet("Goal: help BERT understand relationships between sentences."),
      bullet("50% of pairs: actual next sentence → label = IsNext (1)"),
      bullet("50% of pairs: random sentence from corpus → label = NotNext (0)"),
      bullet("The [CLS] token's output vector is passed to a binary classifier to predict IsNext/NotNext."),
      bullet("Total loss = MLM Loss + NSP Loss (both computed simultaneously during backprop)."),
      noteBox("PPT key: BERT is pre-trained on BookCorpus + Wikipedia. The [CLS] token interacts with all tokens via self-attention, so it captures sentence-level information."),

      // Q2
      qHeader(2, "3", "Sentence: 'The cat sat on the mat' (8 tokens with CLS+SEP). (a) Tokens to mask? (b) Token 'sat' selected; rand=0.85 → what happens? (c) rand=0.65 → what happens? (d) Construct MLM input and label."),
      ansHeader(),
      ansBold("(a) Tokens to mask: ", "15% of 8 = 1.2 ≈ 1 token selected."),
      ansBold("(b) rand = 0.85: ", "0.8 < 0.85 ≤ 0.9 → Replace 'sat' with a RANDOM word from vocabulary (e.g., 'ran'). The model must still predict 'sat' as the original."),
      ansBold("(c) rand = 0.65: ", "0.65 ≤ 0.8 → Replace 'sat' with [MASK] token."),
      ansBold("(d) MLM input: ", "[CLS, the, cat, [MASK], on, the, mat, SEP]"),
      ans("MLM label: [-100, -100, -100, sat, -100, -100, -100, -100]"),
      ans("(-100 means: no loss computed for this position. Loss computed only for the masked position 'sat'.)"),
      noteBox("PPT key: The reason for 10% random + 10% unchanged is so BERT never knows which tokens are actually masked during fine-tuning — it must learn to represent every token correctly, not just rely on [MASK] positions."),

      // Q3
      qHeader(3, "3", "Distinguish BERT from GPT on: (a) architecture (b) pre-training objective (c) attention (d) suitable tasks. Which for sentiment classification?"),
      ansHeader(),
      makeTable(
        ["Dimension", "BERT", "GPT"],
        [
          ["Architecture", "Encoder-only (Vanilla Transformer encoder)", "Decoder-only (Stacked modified decoders)"],
          ["Pre-training objective", "MLM + NSP", "Causal Language Modeling (CLM) — next word prediction"],
          ["Attention mechanism", "Bidirectional self-attention (sees all tokens)", "Masked (causal) self-attention (sees only past tokens)"],
          ["Suitable tasks", "Classification, QA, NER, retrieval, token labeling", "Text generation, summarization, chatbots, completion"],
          ["Output used", "[CLS] embedding for sentence tasks", "Last token's embedding for generation"],
          ["Data", "BookCorpus + Wikipedia (3.3B words)", "BooksCorpus only (0.7B words) for GPT-1"]
        ],
        [2200, 3580, 3580]
      ),
      ans("For sentiment classification → Choose BERT.", { before: 100 }),
      ans("Reason: BERT is fine-tuned by attaching a classification head to the [CLS] token's final hidden state. Since BERT sees the full sentence bidirectionally, it captures richer contextual meaning. GPT is designed for left-to-right generation and is not naturally suited for classification tasks."),

      // Q4
      qHeader(4, "2", "Explain the role of [CLS] and [SEP] tokens in BERT. How is [CLS] used in fine-tuning for classification?"),
      ansHeader(),
      ansBold("[CLS] token: ", "A special token prepended at the start of every input. It has no semantic meaning of its own. Because it attends to all other tokens via self-attention across all encoder layers, its final hidden state 'h_CLS' captures an aggregate representation of the entire input sequence."),
      ansBold("Fine-tuning for classification: ", "h_CLS (size = hidden_dim = 768 for BERT-base) is passed through a linear classification head: logits = W × h_CLS + b. Cross-entropy loss is computed between logits and the true label. Only the classification head weights + BERT weights are updated."),
      ansBold("[SEP] token: ", "Marks the boundary between Sentence A and Sentence B. Input format: [CLS] Sentence-A [SEP] Sentence-B [SEP]. BERT uses this together with segment embeddings to distinguish the two sentences for NSP."),
      noteBox("PPT key: [CLS] is described as a token that 'captures the information from all other tokens' — it's the sentence-level summary vector."),

      // Q5
      qHeader(5, "2", "What are segmentation embeddings? When are they essential?"),
      ansHeader(),
      ans("BERT's input embedding for each token = Token Embedding + Positional Embedding + Segment Embedding."),
      ansBold("Segment Embedding: ", "A learned embedding that indicates which sentence a token belongs to."),
      bullet("All tokens in Sentence A → get embedding E_A"),
      bullet("All tokens in Sentence B → get embedding E_B"),
      ans("Essential for NSP task: Without segment embeddings, BERT cannot tell which tokens belong to Sentence A vs B in the combined input [CLS] Sent-A [SEP] Sent-B [SEP]."),
      ans("Also useful in downstream tasks like Question Answering, where the question is Sentence A and the context passage is Sentence B — the model needs to distinguish them."),

      divider(),

      // ══════════════════════════════════════════════════════════════════
      //  SECTION 2 — GPT
      // ══════════════════════════════════════════════════════════════════
      sectionTitle("SECTION 2 — GPT / Decoder-Only Models"),

      // Q6
      qHeader(6, "4", "Draw GPT decoder architecture. Explain causal (masked) self-attention vs BERT's bidirectional self-attention. Why is masking necessary?"),
      ansHeader(),
      ansBold("GPT Architecture (per PPT): ", "N stacked modified Transformer decoder layers. Each layer contains: (1) Masked Multi-Head Self-Attention, (2) Add & Normalize (residual), (3) Feed-Forward Neural Network, (4) Add & Normalize. Input → Token Embedding + Learned Positional Embedding → N decoder layers → Linear + Softmax → next token probability distribution."),
      ansBold("GPT-1 specs: ", "12 decoder layers, embedding dim = 768, 12 attention heads, context size = 512, FFN hidden = 3072, vocab = 40478. Activation = GELU."),
      p([t("Causal vs Bidirectional Self-Attention:", { bold: true, size: 20, color: "1F3864" })], { before: 100, after: 40 }),
      makeTable(
        ["Aspect", "BERT (Bidirectional)", "GPT (Causal/Masked)"],
        [
          ["Attention scope", "Every token attends to every other token", "Token i attends only to tokens 1..i (past only)"],
          ["Mask applied", "No mask on attention scores", "Upper-triangle of QK^T set to -infinity before softmax"],
          ["After softmax", "All positions have non-zero weights", "Future positions become 0 (e^-inf = 0)"],
          ["Context used", "Full sentence (left + right)", "Only left context (previous tokens)"]
        ],
        [2100, 3630, 3630]
      ),
      ansBold("Why masking is necessary: ", "During training, GPT predicts the next token at every position in parallel using teacher forcing. If a token at position i could attend to position i+1, it would 'cheat' by seeing the answer. The causal mask prevents information leakage from future tokens, which is essential for the autoregressive generation objective P(x_i | x_1,...,x_{i-1})."),
      ansBold("Masked attention matrix (from PPT): ", "QK^T matrix is multiplied element-wise with a lower-triangular mask (0 in lower triangle, -inf in upper), then softmax is applied. This produces attention weights where future positions have weight 0."),

      // Q7
      qHeader(7, "3", "GPT-1: 12 layers, d=768, 12 heads, context=512, FFN=3072, vocab=40478. Compute: (a) embedding params, (b) FFN params per block, (c) total attention params."),
      ansHeader(),
      ansBold("(a) Token Embedding params: ", "|V| × d = 40478 × 768 = 31,087,104 ≈ 31M"),
      ansBold("Positional Embedding params: ", "context_size × d = 512 × 768 = 393,216 ≈ 0.39M"),
      ans("Total embedding params ≈ 31M + 0.39M = 31.39M"),
      ansBold("(b) FFN params per block: ", "FFN has 2 linear layers: (d → FFN_hidden) and (FFN_hidden → d)"),
      formula("Params per block = 2 × (768 × 3072) + 3072 + 768"),
      formula("= 2 × 2,359,296 + 3,840 = 4,722,432 ≈ 4.7M"),
      ans("Total FFN params across all 12 blocks = 12 × 4.7M = 56.4M"),
      ansBold("(c) Attention params per block: ", ""),
      ans("Each attention head: W_q, W_k, W_v each of shape (768 × 64) — since 768/12 heads = 64 per head"),
      formula("Per head: 3 × (768 × 64) = 3 × 49,152 = 147,456 ≈ 147K"),
      formula("For 12 heads: 12 × 147K = 1.77M"),
      ans("Plus output projection linear layer: 768 × 768 = 589,824 ≈ 0.59M"),
      ans("Per block attention total ≈ 1.77M + 0.59M = 2.36M"),
      formula("All 12 blocks: 12 × 2.36M = 28.3M ≈ 27.6M (as per PPT)"),
      noteBox("PPT summary: Total ≈ 31.3M (embeddings) + 56.4M (FFN) + 27.6M (attention) ≈ 117M parameters total."),

      // Q8
      qHeader(8, "3", "Explain CLM objective mathematically. Show autoregressive generation with V={I, like, cold, coffee, <stop>}."),
      ansHeader(),
      ansBold("CLM Training Objective (from PPT): ", "Maximize the joint probability of all tokens in the sequence using the chain rule:"),
      formula("P(x_1, x_2, ..., x_T) = ∏(i=1 to T) P(x_i | x_1, ..., x_{i-1})"),
      ans("Equivalently, minimize negative log-likelihood:"),
      formula("L = - Σ(i=1 to T) log P(x_i | x_1, ..., x_{i-1})"),
      ans("Each token's loss is its cross-entropy against the true next token."),
      ansBold("Autoregressive generation (from PPT): ", ""),
      bullet("Step 1: Feed <go> token → GPT outputs probability distribution over V"),
      bullet("Step 2: Select token with highest prob (e.g., P(I)=0.4) → output 'I'"),
      bullet("Step 3: Feed [<go>, I] → get prob distribution → select 'like' (P=0.35)"),
      bullet("Step 4: Feed [<go>, I, like] → select 'cold' (P=0.45)"),
      bullet("Step 5: Feed [<go>, I, like, cold] → select 'coffee' (P=0.35)"),
      bullet("Step 6: Feed [<go>, I, like, cold, coffee] → select '<stop>' (P=0.5)"),
      formula("P(I like cold coffee) = 0.4 × 0.35 × 0.45 × 0.35 × 0.5 = 0.011"),
      noteBox("PPT key: GPT generates one token at a time. Each new token is appended to the input and the full sequence is fed back. This is 'autoregressive' generation."),

      // Q9
      qHeader(9, "2", "GPT-2: How was WebText created? Tokenizer? Zero-shot key finding?"),
      ansHeader(),
      ansBold("WebText creation (from PPT): ", "Crawled all outbound links from Reddit posts that received ≥3 karma. This ensures diversity and quality (community-filtered content). Wikipedia was excluded to avoid test set contamination. Result: 40 GB of text data (~8 million webpages)."),
      ansBold("Tokenizer: ", "Byte-Level BPE (Byte Pair Encoding at byte level, not character level). Vocabulary size: 50,257 tokens."),
      ansBold("GPT-2 architecture (from PPT): ", "4 model sizes: 117M, 345M, 762M, 1542M params. Context window: 1024. Batch size: 512. Objective: CLM."),
      ansBold("Zero-shot key finding (from PPT): ", "GPT-2 large (1.5B) was evaluated on various benchmarks WITHOUT fine-tuning. It outperformed models trained on domain-specific data (e.g., Wiki, books) on tasks like reading comprehension and language modeling. However, it still underfit the training set — suggesting scaling further is beneficial. Key conclusion: 'Large Language models are unsupervised multitask learners.'"),

      divider(),

      // ══════════════════════════════════════════════════════════════════
      //  SECTION 3 — DECODING STRATEGIES
      // ══════════════════════════════════════════════════════════════════
      sectionTitle("SECTION 3 — Decoding Strategies"),

      // Q10
      qHeader(10, "5", "Given probability table (V={Cold,Coffee,I,Like,Water,<stop>}): (a) Greedy output + joint prob. (b) Beam search k=2. (c) Greedy limitation. (d) Top-P sampling."),
      ansHeader(),
      ansBold("(a) Greedy Search (from PPT): ", "At each time step, always pick the token with the highest probability."),
      makeTable(
        ["Time Step", "All Probs", "Greedy Choice", "Prob"],
        [
          ["t=1", "I=0.40, Coffee=0.25, <stop>=0.15, Cold=0.10, Like=0.05, Water=0.05", "I", "0.40"],
          ["t=2", "Like=0.35, <stop>=0.35, Coffee=0.25, Water=0.10, Cold=0.10, I=0.05", "Like (or <stop> — tied; take Like)", "0.35"],
          ["t=3", "Cold=0.45, Water=0.20, Like=0.15, Coffee=0.10, <stop>=0.05, I=0.05", "Cold", "0.45"],
          ["t=4", "Coffee=0.35, <stop>=0.30, Cold=0.15, Water=0.10, Like=0.09, I=0.01", "Coffee", "0.35"],
          ["t=5", "<stop>=0.50, Coffee=0.20, I=0.10, Cold=0.10, Water=0.05, Like=0.05", "<stop>", "0.50"]
        ],
        [1200, 4400, 1800, 1960]
      ),
      formula("Greedy output: I → Like → Cold → Coffee → <stop>"),
      formula("P(sequence) = 0.40 × 0.35 × 0.45 × 0.35 × 0.50 = 0.0110"),
      ansBold("(b) Beam Search k=2 (from PPT): ", "Maintain top-2 hypotheses at each step by joint probability. At t=1: top-2 are I(0.40) and Coffee(0.25). Expand each at t=2, keep top-2 overall, and so on. Final output = sequence with highest cumulative probability across all hypotheses. Beam search often finds a better sequence than greedy (e.g., Coffee→Like→Cold→Water→<stop> had P=0.035 > 0.011 per PPT example)."),
      ansBold("(c) Greedy limitation (from PPT): ", "Greedy is deterministic and locally optimal — it picks the single best token at each step, but this does NOT guarantee the globally optimal sequence. A lower-probability first token may lead to a much higher-probability complete sequence. Greedy also produces the same output every time (no variety)."),
      ansBold("(d) Top-P Nucleus Sampling (from PPT): ", ""),
      bullet("Sort all tokens by probability in descending order."),
      bullet("Compute cumulative sum of probabilities from the top."),
      bullet("Stop when cumulative sum ≥ p (e.g., p = 0.9)."),
      bullet("Sample randomly from this selected set (after renormalizing)."),
      bullet("The number of tokens selected (k) is dynamic — adjusts per distribution shape."),
      bullet("Preferred over Beam Search when diverse/creative outputs are needed (chatbots, story generation) rather than single best answer."),

      // Q11
      qHeader(11, "3", "Compare Exhaustive vs Greedy vs Beam Search complexity. Deterministic vs Stochastic. Problem with fixed k in Top-k."),
      ansHeader(),
      makeTable(
        ["Strategy", "Time Complexity", "Output quality", "Deterministic?"],
        [
          ["Exhaustive", "|V|^T — completely infeasible (|V|=40478 → 40478^5 ≈ 10^23 sequences per PPT)", "Optimal (guaranteed)", "Yes"],
          ["Greedy", "O(T × |V|)", "Locally optimal, not globally optimal", "Yes"],
          ["Beam Search k", "O(k × T × |V|)", "Better than greedy, approaches optimal as k→|V|", "Yes"],
          ["Top-k sampling", "O(T × k) per step", "Varies — creative/diverse", "No (stochastic)"],
          ["Top-P sampling", "O(T × |V|) for sorting", "Dynamic — adapts to distribution", "No (stochastic)"]
        ],
        [1600, 3200, 2500, 2060]
      ),
      ansBold("Stochastic strategies (from PPT): ", "Top-k and Top-p introduce randomness by sampling from a subset of tokens rather than taking the argmax. This produces variety — the same prompt can generate different outputs. Per PPT: 'Human predictions have high variance whereas beam search predictions have low variance. Giving a chance to other highly probable tokens leads to variety.'"),
      ansBold("Problem with fixed k (from PPT): ", ""),
      bullet("For a FLAT distribution (many tokens nearly equally probable): fixed k=5 excludes many tokens with similar probability → less variety, less creative output."),
      bullet("For a PEAKED distribution (one token dominates): fixed k=5 includes improbable tokens → may generate meaningless sentences."),
      bullet("Top-P solves this by making k dynamic — adapts to the shape of the distribution."),

      // Q12
      qHeader(12, "2", "Top-k k=2: P(I)=0.40, P(Coffee)=0.25. (a) Normalize. (b) rand=0.7 → which token?"),
      ansHeader(),
      ansBold("(a) Normalize (from PPT): ", ""),
      formula("P(I) normalized = 0.40 / (0.40 + 0.25) = 0.40 / 0.65 = 0.615"),
      formula("P(Coffee) normalized = 0.25 / 0.65 = 0.385"),
      ansBold("(b) CDF: ", "[0 → 0.615 → 1.0]"),
      ans("rand = 0.7 → 0.7 falls in range [0.615, 1.0] → Coffee is selected."),
      ans("(If rand had been 0.58 → falls in [0, 0.615] → I would be selected.)"),

      divider(),

      // ══════════════════════════════════════════════════════════════════
      //  SECTION 4 — TOKENIZATION
      // ══════════════════════════════════════════════════════════════════
      sectionTitle("SECTION 4 — LLM Tokenization"),

      // Q13
      qHeader(13, "4", "BPE algorithm step-by-step. Corpus: 'knowing the name of something is different...' (a) initial vocab (b) first 2 merges (c) OOV handling (d) BPE vs WordPiece."),
      ansHeader(),
      ansBold("BPE Algorithm Steps (from PPT): ", ""),
      bullet("Step 1: Normalize text (lowercase, remove accents, handle HTML, etc.)"),
      bullet("Step 2: Pre-tokenize by whitespace → get individual words + their counts"),
      bullet("Step 3: Append </w> at end of each word to mark word boundaries"),
      bullet("Step 4: Initialize vocabulary = all individual characters in corpus"),
      bullet("Step 5: Count frequency of all adjacent byte-pairs"),
      bullet("Step 6: Merge the most frequently occurring pair → add merged token to vocab"),
      bullet("Step 7: Repeat Steps 5-6 for a set number of merges (hyperparameter)"),
      ansBold("(a) Initial vocabulary (from PPT example): ", "All unique characters in corpus + </w> = {k, n, o, w, i, g, t, h, e, a, m, f, s, d, r, b, u, </w>} — size ≈ 22 per PPT"),
      ansBold("(b) First 2 merge operations (from PPT): ", ""),
      bullet("Count pair frequencies across all words. 'knowing' appears 3 times, 'something' 3 times, etc."),
      bullet("Merge 1: Most frequent pair is (i, n) with count from 'knowing' (3) + 'something' (3) + others → merge to form 'in'. Update all words."),
      bullet("Merge 2: After updating, count again. Next most frequent might be (in, g) → 'ing' appears in 'knowing' (3) + 'something' (3) + 'everything' → merge 'ing'."),
      ansBold("(c) OOV handling at test time (from PPT): ", "Split unseen word into individual characters → apply the learned merge rules in the same order they were learned during training → merge characters into larger known subword units."),
      ansBold("(d) BPE vs WordPiece (from PPT): ", ""),
      makeTable(
        ["Aspect", "BPE", "WordPiece"],
        [
          ["Merge criterion", "Merge pair with highest RAW frequency", "Merge pair with highest SCORE = freq(pair) / (freq(a) × freq(b))"],
          ["Effect", "Prefers common pairs regardless of individual token frequency", "Prefers pairs where individual tokens are rare — more informative merges"],
          ["Used by", "GPT, GPT-2, RoBERTa", "BERT, DistilBERT"]
        ],
        [2000, 3680, 3680]
      ),

      // Q14
      qHeader(14, "3", "V={a,b,c,lo,he}. Tokenize 'hello lol' using BPE step-by-step. Final output. Compare word/char/sub-word tokenization."),
      ansHeader(),
      ansBold("Step-by-step BPE (from PPT): ", ""),
      ans("Start: 'hello' → [h, e, l, l, o],  'lol' → [l, o, l]"),
      ans("Search for byte-pair 'lo' in all words:"),
      bullet("'hello': [h, e, l, l, o] → 'l' and 'o' are adjacent at position 3-4 → merge → [h, e, l, lo]"),
      bullet("'lol': [l, o, l] → 'l' and 'o' at position 0-1 → merge → [lo, l]"),
      ans("Search for byte-pair 'he' in updated words:"),
      bullet("'hello' is now [h, e, l, lo] → 'h' and 'e' adjacent at 0-1 → merge → [he, l, lo]"),
      bullet("'lol' is [lo, l] → no 'he' pair"),
      formula("Final tokenized output:  'hello' → he #l #lo    |    'lol' → lo #l"),
      ans("(## prefix denotes a subword that doesn't start a new word)"),
      makeTable(
        ["Level", "Vocabulary size", "OOV handling", "Sequence length"],
        [
          ["Word-level", "Very large (100K+) — one token per word", "Fails on unseen words (UNK token)", "Shortest"],
          ["Character-level", "Very small (~100s) — one token per character", "No OOV — every char is known", "Very long (5× longer)"],
          ["Sub-word (BPE)", "Moderate (30K–50K) — learned subwords", "Decompose into known subwords", "Middle ground"]
        ],
        [1600, 2500, 2700, 2560]
      ),

      // Q15
      qHeader(15, "2", "Three desirable properties of sub-word tokenizer. Why SentencePiece for multilingual models? Unigram LM vs BPE approach."),
      ansHeader(),
      ansBold("Three desirable properties (from PPT): ", ""),
      bullet("(1) Moderate vocabulary size — not too large (computational cost) nor too small (OOV issues)"),
      bullet("(2) Efficiently handle unknown words during inference — via subword decomposition"),
      bullet("(3) Language-agnostic — works without language-specific assumptions (no whitespace requirement)"),
      ansBold("SentencePiece for T5 (from PPT): ", "SentencePiece treats the raw input as a sequence of Unicode characters — it does NOT require pre-tokenization by whitespace. This makes it ideal for Japanese, Chinese, and other languages without word delimiters. It also ensures consistent tokenization between training and inference regardless of the language."),
      ansBold("Unigram LM vs BPE (from PPT): ", ""),
      bullet("BPE: starts with character-level vocabulary, ADDS merge rules iteratively (bottom-up)."),
      bullet("Unigram LM: starts with a large word-level vocabulary, REMOVES tokens iteratively — tokens that contribute least to the overall corpus likelihood are pruned (top-down)."),
      bullet("Both converge to a moderate-sized sub-word vocabulary, but via opposite directions."),

      divider(),

      // ══════════════════════════════════════════════════════════════════
      //  SECTION 5 — T5
      // ══════════════════════════════════════════════════════════════════
      sectionTitle("SECTION 5 — T5 and Architecture Comparisons"),

      // Q16
      qHeader(16, "3", "T5 text-to-text paradigm with 3 task examples. C4 dataset. 5 factors affecting LLM performance."),
      ansHeader(),
      ansBold("Text-to-Text paradigm (from PPT): ", "T5 formulates EVERY NLP task as a string-to-string transformation. The task name is prepended to the input as a text prefix."),
      makeTable(
        ["Task", "Input to T5", "Output from T5"],
        [
          ["Sentiment classification", "\"classify: I loved this movie\"", "\"positive\""],
          ["Machine translation", "\"translate English to German: Hello\"", "\"Hallo\""],
          ["Summarization", "\"summarize: The quick brown fox... (long text)\"", "\"A fox jumps over a dog.\""],
          ["Question Answering", "\"question: What is the capital? context: France is...\"", "\"Paris\""],
        ],
        [2000, 3680, 3680]
      ),
      ansBold("C4 Dataset (from PPT): ", "Colossal Clean Crawled Corpus. 750 GB of text, 300 million documents, 156 billion tokens. Mainly English. Tokenizer: SentencePiece with vocabulary size 32,000. Dataset is 52× bigger than BERT's pre-training data."),
      ansBold("5 Factors affecting LLM performance (from PPT): ", ""),
      bullet("(1) Size of the dataset: e.g., Books (0.7B) vs BookCorpus+Wikipedia (3.5B)"),
      bullet("(2) Pre-training objective: CLM vs MLM vs span-corruption (T5's denoising objective)"),
      bullet("(3) Model size (number of parameters): GPT 117M vs BERT-Large 336M"),
      bullet("(4) Training duration: T times vs 4T steps of training"),
      bullet("(5) Fine-tuning approach for downstream tasks: full fine-tuning vs adapter vs prompt tuning"),

      // Q17
      qHeader(17, "2", "Compare GPT, BERT, T5 on: pre-training objective, suitable tasks, attention mechanism (as a table)."),
      ansHeader(),
      makeTable(
        ["Dimension", "GPT (Decoder-only)", "BERT (Encoder-only)", "T5 (Encoder-Decoder)"],
        [
          ["Pre-training objective", "CLM (next token prediction)", "MLM + NSP", "Span-corruption denoising (mask spans, predict them)"],
          ["Suitable tasks", "Text generation, chatbots, completion, summarization", "Classification, QA, NER, retrieval", "All NLP tasks via text-to-text format"],
          ["Attention in encoder", "N/A (no encoder)", "Bidirectional self-attention", "Bidirectional self-attention"],
          ["Attention in decoder", "Causal (masked) self-attention", "N/A (no decoder)", "Causal self-attention + cross-attention to encoder"],
          ["Tokenizer", "BPE (GPT-1/2)", "WordPiece", "SentencePiece"],
          ["Use [CLS]?", "No", "Yes — for sentence-level tasks", "No — output is text string"]
        ],
        [2000, 2500, 2200, 2660]
      ),

      divider(),

      // ══════════════════════════════════════════════════════════════════
      //  SECTION 6 — MoE
      // ══════════════════════════════════════════════════════════════════
      sectionTitle("SECTION 6 — Mixture of Experts (MoE)"),

      // Q18
      qHeader(18, "4", "MoE architecture with diagram. (a) What are experts? (b) Router mechanism + formula. (c) Dense vs Sparse MoE. (d) Why efficient scaling?"),
      ansHeader(),
      ansBold("(a) What are Experts (from PPT): ", "In an MoE layer, the single FFNN of a standard Transformer is replaced by multiple FFNNs ('experts'). Each expert is a full FFNN (not a piece of one). In a standard decoder: each token passes through the same FFNN. In MoE: only a subset of FFNNs (experts) is activated per token."),
      ansBold("Architecture: ", "MoE Layer = Router/Gate Network + Set of N Experts (FFNNs). The Router is placed just before the experts. Each decoder block now contains more FFNNs (one per expert) instead of one."),
      ansBold("(b) Router Mechanism and Formula (from PPT): ", ""),
      formula("G(x) = Softmax(x · W_r)"),
      ans("Where: x = input token embedding, W_r = router weight matrix (d × n_experts), G(x) = probability distribution over all experts."),
      ans("The router selects top-k experts (typically k=1 or 2 for Sparse MoE). The MoE layer output is:"),
      formula("Y = Σ_i  G(x)_i × E_i(x)    for selected experts i"),
      ans("where E_i(x) is the output of the i-th expert FFNN for input x. Unselected experts contribute 0."),
      ansBold("(c) Dense vs Sparse MoE (from PPT): ", ""),
      makeTable(
        ["Aspect", "Dense MoE", "Sparse MoE"],
        [
          ["Experts activated", "ALL experts activated for every token", "Only TOP-K experts activated (k=1 or 2 typically)"],
          ["Gating output", "Weighted combination of all expert outputs", "Weighted combination of only selected expert outputs"],
          ["Computation cost", "High — all experts compute for every token", "Low — only k experts compute per token"],
          ["Current LLMs", "Rarely used", "Standard — when you see 'MoE model', it's Sparse MoE"],
        ],
        [2000, 3680, 3680]
      ),
      ansBold("(d) Efficient scaling (from PPT): ", "Neural scaling laws state performance improves with model size. But training a 1.6T parameter dense model requires proportionally more compute per token. MoE decouples model SIZE from COMPUTE: the Switch Transformer (1.6T params) activates only ~7B params per token. Total parameters are huge but per-token compute stays manageable. 'Only a subset of parameters gets activated both during training and inference.'"),

      // Q19
      qHeader(19, "3", "Router computation. MoE output formula explanation. Expert specialization example."),
      ansHeader(),
      ansBold("(a) Router computation (from PPT): ", ""),
      bullet("Input: token embedding x of shape (d,)"),
      bullet("Router weight matrix W_r of shape (d × n_experts)"),
      formula("Step 1: scores = x · W_r   →  shape (n_experts,)"),
      formula("Step 2: G(x) = Softmax(scores)  →  probability distribution over experts"),
      bullet("Step 3: Select top-k experts (those with highest G(x) values). Set all other values to 0."),
      ansBold("(b) MoE output formula (from PPT): ", "Y = Σ G(x)_i × E_i(x)"),
      bullet("G(x)_i = routing probability (gate value) for expert i — how strongly this expert is selected"),
      bullet("E_i(x) = the output of expert FFNN i given input x"),
      bullet("The final output Y is a weighted sum: selected experts' outputs weighted by their gate values"),
      bullet("Unselected experts: G(x)_i = 0 → they contribute nothing → their computation is skipped"),
      ansBold("(c) Expert specialization (from PPT): ", "Experts do NOT specialize in domains like 'Biology' or 'Finance'. Instead, per PPT: they learn to handle 'specific tokens in specific contexts.' Examples from the ST-MoE paper: some experts activate for punctuation, some for specific verb forms, some for named entities. It is token-level syntactic specialization, not semantic/domain specialization."),

      divider(),

      // ══════════════════════════════════════════════════════════════════
      //  SECTION 7 — PEFT
      // ══════════════════════════════════════════════════════════════════
      sectionTitle("SECTION 7 — PEFT (Parameter-Efficient Fine-Tuning)"),

      // Q20
      qHeader(20, "4", "Explain all 4 PEFT techniques: Soft Prompt, Prefix, Adapters (compute param savings d=1024, m=24), LoRA (formula, what's trained/frozen)."),
      ansHeader(),
      ansBold("Why PEFT? (from PPT): ", "Full fine-tuning of LLMs requires enormous GPU memory, lots of training data, risks catastrophic forgetting, and creates a full model copy per task. PEFT trains <1% of parameters while achieving comparable performance."),
      ansBold("(a) Soft Prompt Tuning (from PPT): ", ""),
      bullet("Prepend a trainable tensor (soft prompt tokens) to the model's input embeddings."),
      bullet("The original pre-trained model weights are FROZEN. Only the soft prompt tokens (a small matrix of size n_prompt × d) are trained."),
      bullet("At inference: the task-specific soft prompt is prepended to every input."),
      bullet("Storage: only the small prompt matrix per task — not a full model copy."),
      ansBold("(b) Prefix Tuning (from PPT): ", ""),
      bullet("Prepend learnable prefix vectors to the Key (K) and Value (V) matrices in EVERY attention layer."),
      bullet("Frozen: ALL Transformer weights. Trained: prefix vectors only."),
      bullet("More expressive than soft prompt tuning because the prefix influences attention at every layer, not just the input."),
      bullet("Modular and space-efficient: only store prefix vectors per task."),
      ansBold("(c) Adapters (from PPT): ", ""),
      bullet("Insert a small 'Adapter' module after each Transformer sub-layer (after attention and after FFNN)."),
      bullet("Adapter architecture (bottleneck): Linear(d → m) → nonlinearity → Linear(m → d) + residual skip."),
      bullet("Frozen: all original Transformer weights. Trained: adapter parameters only."),
      ansBold("Parameter savings (from PPT): ", "d=1024, m=24"),
      formula("Full fine-tuning of one weight matrix: d × d = 1024 × 1024 = 1,048,576 ≈ 1M params"),
      formula("Adapter (two layers): 2 × (d × m) = 2 × (1024 × 24) = 49,152 ≈ 49K params"),
      formula("Savings: 1,048,576 / 49,152 ≈ 21× fewer parameters"),
      ansBold("Adapter limitations (from PPT): ", "Increased inference latency (extra layers at inference time), architectural rigidity, and some techniques showed better performance with less compute."),
      ansBold("(d) LoRA — Low-Rank Adaptation (from PPT): ", ""),
      formula("W' = W + ΔW = W + A × B"),
      bullet("W = original pre-trained weight matrix (d × k) — FROZEN"),
      bullet("A = low-rank matrix of shape (d × r) — TRAINED, initialized with Gaussian distribution"),
      bullet("B = low-rank matrix of shape (r × k) — TRAINED, initialized to ZERO"),
      bullet("r ≪ min(d, k) — rank is very small (e.g., r=4, r=8)"),
      bullet("At init: B=0 → ΔW = AB = 0 → model starts identical to pre-trained model → stable training start"),
      bullet("LoRA params: d×r + r×k vs full fine-tuning d×k → reduction factor = r/min(d,k)"),
      noteBox("PPT key: LoRA reduces trainable parameters, lower memory and compute requirements, while retaining model capabilities. It can be applied to Q, K, V, and output projection matrices of attention."),

      // Q21
      qHeader(21, "3", "LoRA matrix example: W(4×3). Rank r=1. (a) Design A(4×1), B(1×3). (b) ΔW=AB. (c) W'=W+ΔW. (d) Param count + reduction."),
      ansHeader(),
      ansBold("Given W (4×3): ", ""),
      formula("W = [[1, 2, 3],"),
      formula("     [4, 8, 12],"),
      formula("     [2, 4, 6],"),
      formula("     [3, 6, 9]]"),
      ansBold("(a) Choose A(4×1) and B(1×3) with rank r=1: ", ""),
      formula("A = [[1], [2], [1], [1.5]]    B = [[0.1, 0.2, 0.3]]"),
      ansBold("(b) ΔW = A × B (4×1 × 1×3 = 4×3): ", ""),
      formula("ΔW = [[1×0.1,  1×0.2,  1×0.3 ],"),
      formula("      [2×0.1,  2×0.2,  2×0.3 ],"),
      formula("      [1×0.1,  1×0.2,  1×0.3 ],"),
      formula("      [1.5×0.1, 1.5×0.2, 1.5×0.3]]"),
      formula("    = [[0.1, 0.2, 0.3],"),
      formula("       [0.2, 0.4, 0.6],"),
      formula("       [0.1, 0.2, 0.3],"),
      formula("       [0.15, 0.30, 0.45]]"),
      ansBold("(c) W' = W + ΔW: ", ""),
      formula("W' = [[1.1, 2.2, 3.3],"),
      formula("      [4.2, 8.4, 12.6],"),
      formula("      [2.1, 4.2, 6.3],"),
      formula("      [3.15, 6.30, 9.45]]"),
      ansBold("(d) Parameter count: ", ""),
      formula("LoRA trainable params: A(4×1) + B(1×3) = 4 + 3 = 7 parameters"),
      formula("Full fine-tuning: W(4×3) = 12 parameters"),
      formula("Reduction: 7/12 ≈ 58% reduction (train only 7 params instead of 12)"),

      // Q22
      qHeader(22, "3", "Intrinsic Dimension in LoRA. Given W=[[1,2,3],[4,8,12],[2,4,6],[3,6,9]]. (a) Column independence. (b) Rank. (c) Intrinsic dim. (d) Justification for LoRA."),
      ansHeader(),
      ansBold("(a) Linear independence check (from PPT): ", ""),
      formula("Column 1: c1 = [1, 4, 2, 3]^T"),
      formula("Column 2: c2 = [2, 8, 4, 6]^T = 2 × c1  →  LINEARLY DEPENDENT"),
      formula("Column 3: c3 = [3, 12, 6, 9]^T = 3 × c1  →  LINEARLY DEPENDENT"),
      ans("All columns are scalar multiples of c1 → only 1 linearly independent direction."),
      ansBold("(b) Rank of W: ", "Rank = 1. Even though W has 4×3 = 12 elements, it only has 1 independent direction."),
      ansBold("(c) Intrinsic Dimension (from PPT): ", "The intrinsic dimension = 1. This means the matrix looks like it's 4×3 (12D), but the actual information it carries lives in a 1-dimensional subspace. The second and third columns are redundant — they are just scaled versions of the first."),
      ansBold("(d) Justification for LoRA (from PPT): ", "The full model weights may have millions or billions of parameters, but the effective fine-tuning update ΔW happens in a much lower-dimensional space. The low-rank matrices A and B represent the meaningful fine-tuning directions. The intrinsic dimension tells us that most of the 'information' in ΔW can be captured with rank r ≪ min(d,k) — this is why LoRA works despite using far fewer parameters than full fine-tuning."),

      // Q23
      qHeader(23, "2", "Why is full fine-tuning of LLaMA-65B challenging? 3 challenges. How PEFT helps. When to prefer full FT?"),
      ansHeader(),
      ansBold("3 Challenges of full fine-tuning (from PPT): ", ""),
      bullet("(1) Enormous GPU memory requirement: storing model weights + gradients + optimizer states for a 65B model requires hundreds of GB of VRAM — far beyond a single consumer GPU."),
      bullet("(2) Huge training data requirement: fine-tuning all parameters needs substantial task-specific data to avoid overfitting."),
      bullet("(3) Catastrophic forgetting: updating all weights risks overwriting the general knowledge learned during pre-training."),
      ansBold("How PEFT addresses these (from PPT): ", "PEFT trains only a small fraction (<1%) of parameters → reduced GPU memory, less data needed, base model knowledge preserved (frozen), and only small task-specific modules need to be stored/shared."),
      ansBold("When to prefer full fine-tuning (from PPT): ", "When the target domain is drastically different from the pre-training data AND you have a large labeled dataset. Also when in-context learning performance is insufficient (PPT notes: 'Prompting generally performs worse than fine-tuning')."),

      divider(),

      // ══════════════════════════════════════════════════════════════════
      //  SECTION 8 — QUANTIZATION / QLoRA
      // ══════════════════════════════════════════════════════════════════
      sectionTitle("SECTION 8 — Quantization and QLoRA"),

      // Q24
      qHeader(24, "4", "Quantize W=[[1.2,-0.5,3.1],[-2.4,0.8,-1.6]] from FP32 to 4-bit. (a) range (b) max_abs (c) scaling factor (d) quantize (e) de-quantize + error for W[0][2]=3.1."),
      ansHeader(),
      ansBold("(a) 4-bit signed integer range (from PPT): ", "4-bit signed: 2^4 = 16 values. Range: [-8, 7]   (2^(4-1) = 8, so min = -8, max = 7)"),
      ansBold("(b) Maximum absolute value: ", ""),
      formula("Values: 1.2, -0.5, 3.1, -2.4, 0.8, -1.6"),
      formula("max_abs = max(|1.2|, |-0.5|, |3.1|, |-2.4|, |0.8|, |-1.6|) = 3.1"),
      ansBold("(c) Scaling factor S (from PPT): ", ""),
      formula("S = max_abs / (2^(bits-1) - 1) = 3.1 / (2^3 - 1) = 3.1 / 7 = 0.4429"),
      ansBold("(d) Quantization formula (from PPT): Q(x) = round(x / S): ", ""),
      formula("Q(1.2)  = round(1.2  / 0.4429) = round(2.709) =  3"),
      formula("Q(-0.5) = round(-0.5 / 0.4429) = round(-1.129) = -1"),
      formula("Q(3.1)  = round(3.1  / 0.4429) = round(6.999) =  7"),
      formula("Q(-2.4) = round(-2.4 / 0.4429) = round(-5.419) = -5"),
      formula("Q(0.8)  = round(0.8  / 0.4429) = round(1.806) =  2"),
      formula("Q(-1.6) = round(-1.6 / 0.4429) = round(-3.612) = -4"),
      formula("Quantized W = [[3, -1, 7], [-5, 2, -4]]"),
      ansBold("(e) De-quantization (from PPT): De-Q(x) = x_int × S: ", ""),
      formula("De-Q(3)  = 3  × 0.4429 = 1.329  (original: 1.2, error: 0.129)"),
      formula("De-Q(-1) = -1 × 0.4429 = -0.443 (original: -0.5, error: 0.057)"),
      formula("De-Q(7)  = 7  × 0.4429 = 3.100  (original: 3.1, error: 0.000)"),
      formula("De-Q(-5) = -5 × 0.4429 = -2.215 (original: -2.4, error: 0.185)"),
      formula("De-Q(2)  = 2  × 0.4429 = 0.886  (original: 0.8, error: 0.086)"),
      formula("De-Q(-4) = -4 × 0.4429 = -1.772 (original: -1.6, error: 0.172)"),
      ans("Reconstruction error for W[0][2]=3.1: |3.1 - 3.100| ≈ 0.000 (near-perfect, as 3.1 maps exactly to integer 7 at the boundary)."),
      noteBox("PPT key: The reconstructed matrix is 'slightly different from the original due to the loss of precision during quantization.' Max error occurs at non-boundary values."),

      // Q25
      qHeader(25, "3", "QLoRA formula. 3 key steps. Memory estimate for LLaMA-13B. Two benefits over plain LoRA."),
      ansHeader(),
      ansBold("QLoRA Formula (from PPT): ", ""),
      formula("W' = Quantized(W) + ΔW = Quantized(W) + A × B"),
      bullet("Quantized(W) = the base model weights quantized to 4-bit precision — FROZEN during fine-tuning"),
      bullet("A × B = LoRA low-rank adaptation — the ONLY trainable parameters"),
      bullet("Only A and B are updated via gradient descent; the quantized base does forward pass only."),
      ansBold("3 Key Steps of QLoRA (from PPT): ", ""),
      bullet("Step 1: 4-Bit Quantization of base model — reduces memory footprint by 4x-8x. Quantized model is frozen."),
      bullet("Step 2: LoRA Fine-Tuning on quantized model — add low-rank matrices A and B on top of frozen quantized base. Only A, B are trained."),
      bullet("Step 3: Backpropagation with frozen quantized base — gradients flow only through A and B (full precision). Quantized base participates only in forward pass."),
      ansBold("Memory estimate for LLaMA-13B (from PPT): ", ""),
      formula("Full fine-tuning: 65 GB VRAM (13B params × ~5 bytes/param for weights+gradients)"),
      formula("QLoRA (4-bit quantization): 4x-8x reduction → approximately 15-20 GB VRAM"),
      ans("This fits on a single A100 (40GB) or even some consumer GPUs (24GB) — which is the key practical advantage."),
      ansBold("Two benefits of QLoRA over plain LoRA (from PPT): ", ""),
      bullet("(1) Memory savings beyond LoRA: plain LoRA still loads the FULL base model in 16-bit precision. QLoRA compresses the base model to 4-bit → massive additional memory reduction."),
      bullet("(2) Cost efficiency: fine-tuning a 65B model costs thousands in cloud compute with full or plain-LoRA. QLoRA enables fine-tuning on a single GPU."),

      // Q26
      qHeader(26, "2", "PTQ vs QAT trade-offs. Which does QLoRA resemble and why?"),
      ansHeader(),
      makeTable(
        ["Aspect", "Post-Training Quantization (PTQ)", "Quantization-Aware Training (QAT)"],
        [
          ["When done", "After training is complete — quantize the frozen model", "During training/fine-tuning — simulate quantization effects"],
          ["Accuracy", "Some accuracy loss (model not optimized for quantized weights)", "Better accuracy — model adapts to quantization noise during training"],
          ["Compute cost", "Very fast — one-time conversion, no retraining", "Higher — requires training loop with quantization simulation"],
          ["Memory during training", "Full model loaded temporarily for conversion only", "Quantization-aware forward/backward pass throughout training"],
          ["Common use", "Deployment optimization of already-trained models", "When high accuracy is needed despite low-bit quantization"]
        ],
        [2000, 3680, 3680]
      ),
      ansBold("QLoRA vs PTQ/QAT (from PPT): ", "QLoRA most closely resembles PTQ: the base model is quantized BEFORE fine-tuning begins (the quantized weights are frozen, not updated). However, QLoRA is NOT pure inference-time quantization — it uses the quantized model as a fixed foundation and trains LoRA adapters on top. This hybrid approach gives PTQ's memory savings while recovering accuracy through the LoRA adaptation."),

      divider(),

      // ══════════════════════════════════════════════════════════════════
      //  SECTION 9 — INTEGRATION
      // ══════════════════════════════════════════════════════════════════
      sectionTitle("SECTION 9 — Integration & Cross-Cutting Questions"),

      // Q27
      qHeader(27, "5", "Customer support chatbot: 10K labeled examples, single A100 40GB. (a) BERT or GPT? (b) PEFT method? (c) Tokenizer? (d) Decoding strategy? (e) Inference memory reduction?"),
      ansHeader(),
      ansBold("(a) BERT or GPT? → GPT (Decoder-only): ", "A chatbot generates free-form responses — this is a generation task, which GPT is designed for. BERT is encoder-only and suited for classification/extraction, not generation. Specifically, a GPT-family model (e.g., LLaMA, Mistral) pre-trained on dialogue data would be ideal."),
      ansBold("(b) PEFT method? → QLoRA: ", "Single A100 40GB cannot full fine-tune large GPT models. Plain LoRA still requires the full model in 16-bit. QLoRA quantizes the base model to 4-bit (fits in ~15-20GB) and trains only LoRA adapters → ideal for this hardware constraint. 10K examples is enough for LoRA fine-tuning."),
      ansBold("(c) Tokenizer? → BPE (Byte-Pair Encoding): ", "GPT family models use BPE tokenizers. If multilingual support is needed, SentencePiece is preferred. Vocabulary size typically 32K-50K."),
      ansBold("(d) Decoding strategy? → Top-P Nucleus Sampling: ", "Chatbots need accurate responses (so not fully random) but also some variety so answers don't feel repetitive (so not pure greedy/beam). Top-p (p≈0.9) achieves this balance — it samples from a dynamic set of probable tokens, producing natural-sounding diverse responses."),
      ansBold("(e) Inference memory reduction? → Post-Training Quantization (INT8 or INT4): ", "After fine-tuning with QLoRA, apply quantization at deployment. INT8 reduces memory by 2x (FP16→INT8). INT4 reduces by 4x. Tools like bitsandbytes, GPTQ, or llama.cpp implement this efficiently."),

      // Q28
      qHeader(28, "3", "Perplexity: (a) mathematical definition (b) compute for P=0.001, N=10 tokens (c) does lower PP always mean better downstream performance?"),
      ansHeader(),
      ansBold("(a) Perplexity definition (from PPT): ", "Perplexity measures how well a language model predicts a test sequence. Lower = better. It is the exponentiated average negative log-likelihood per token:"),
      formula("PP(W) = P(w_1, w_2, ..., w_N)^(-1/N)"),
      formula("      = exp( -(1/N) × Σ log P(w_i | w_1,...,w_{i-1}) )"),
      formula("      = exp(H)    where H = cross-entropy"),
      ansBold("(b) Computation: ", "P(sequence) = 0.001, N = 10 tokens"),
      formula("PP = (0.001)^(-1/10) = (10^-3)^(-1/10) = 10^(3/10) = 10^0.3 ≈ 1.995"),
      ans("So PP ≈ 2.0. The model assigns on average a probability of 1/2 to each token — it's approximately choosing between 2 options per step."),
      ansBold("(c) Lower PP → always better? (from PPT): ", "NO. Perplexity is an intrinsic metric measured on the same distribution the model was trained/evaluated on. A model can have low perplexity on its training distribution but poor performance on downstream tasks (extrinsic evaluation). For example: a model fine-tuned on Wikipedia may have low PP on Wikipedia text but fail at customer support QA. Extrinsic benchmarks (MMLU, BIG-bench, task-specific F1) are needed to truly measure downstream performance."),

      // Q29
      qHeader(29, "3", "CLM vs MLM: (a) mathematical objectives (b) which models use which (c) one argument for CLM despite apparent limitation."),
      ansHeader(),
      ansBold("(a) Training objectives (from PPT): ", ""),
      formula("CLM (Causal LM): maximize Σ(i=1 to T) log P(x_i | x_1, ..., x_{i-1})"),
      ans("Left-to-right: each token predicted from only past context."),
      formula("MLM (Masked LM): maximize Σ_{i ∈ masked} log P(x_i | x_{\\i})"),
      ans("Bidirectional: each masked token predicted from all other (non-masked) tokens — left AND right context."),
      ansBold("(b) Models (from PPT): ", ""),
      bullet("CLM → GPT-1, GPT-2, GPT-3, LLaMA, Mistral, Falcon, Gemma (decoder-only family)"),
      bullet("MLM → BERT, RoBERTa, DistilBERT, ALBERT (encoder-only family)"),
      bullet("Both combined (span-corruption/denoising) → T5, BART (encoder-decoder family)"),
      ansBold("(c) Argument for CLM (from PPT): ", "MLM has a pre-training vs inference mismatch: during pre-training, [MASK] tokens are present in the input. During fine-tuning/inference, [MASK] tokens are never seen — the model is exposed to an input distribution it was never pre-trained on. CLM has NO such mismatch: the training objective (predict next token) is identical to what the model does at inference (generate next token). This makes CLM-pretrained models (GPT) more directly applicable to generation tasks without fine-tuning."),

      // Q30
      qHeader(30, "4", "Short notes (4-5 lines each): (a) [CLS] in BERT QA. (b) GPT learned vs sinusoidal PE. (c) Load balancing in MoE. (d) LoRA B matrix initialized to zero."),
      ansHeader(),
      ansBold("(a) [CLS] in BERT QA (from PPT): ", "For question answering, BERT is fine-tuned differently from classification. The [CLS] output is NOT the only important output. Instead, two additional learned vectors (start-vector and end-vector) are trained to predict the start and end positions of the answer span within the context. Each context token's output embedding is compared with these vectors via dot product to find the answer span. The [CLS] embedding is still used for the NSP-style sentence relationship understanding."),
      ansBold("(b) GPT learned vs sinusoidal PE (from PPT): ", "The original Transformer (Vaswani et al.) uses FIXED sinusoidal positional encodings: PE(pos, 2i) = sin(pos/10000^(2i/d)), PE(pos, 2i+1) = cos(...). These are mathematically defined and cannot change. GPT uses LEARNED positional embeddings — each position gets a trainable embedding vector initialized randomly and updated through gradient descent. This allows the model to discover the optimal positional representation for its specific data distribution rather than being constrained to sinusoidal patterns."),
      ansBold("(c) Load balancing problem in MoE (from PPT): ", "The router is trained jointly with the experts. If not regularized, the router tends to always send tokens to the same 1-2 experts (those that happened to perform well early in training). This creates a 'rich get richer' collapse: popular experts get more gradient updates and improve, while other experts never receive tokens and remain undertrained — wasted capacity. To fix this, an auxiliary load-balancing loss is added during training that penalizes unequal token distribution across experts, encouraging all experts to receive roughly equal fractions of tokens."),
      ansBold("(d) LoRA B=0 initialization (from PPT): ", "LoRA initializes matrix B to all zeros. Since ΔW = A × B and B=0 at the start, ΔW = 0 → W' = W + 0 = W. This means the model starts fine-tuning from exactly the same state as the pre-trained model — the adaptation begins from a stable, well-understood starting point. If B were initialized randomly, the initial ΔW would be random and non-zero, potentially disrupting the pre-trained model's performance from the very first step. A is initialized with Gaussian values to break symmetry so different LoRA dimensions can learn different update directions."),

      divider(),

      // Formula Sheet
      sectionTitle("Quick Reference — Formula Sheet (from PPT)"),
      makeTable(
        ["Concept", "Formula / Key Fact"],
        [
          ["BERT MLM masking rule", "15% selected; 80%→[MASK], 10%→random token, 10%→unchanged"],
          ["BERT input format", "[CLS] Sent-A [SEP] Sent-B [SEP] + token/positional/segment embeddings"],
          ["NSP label", "50% IsNext(1), 50% NotNext(0)"],
          ["Total BERT loss", "Loss = MLM Cross-Entropy Loss + NSP Binary Classification Loss"],
          ["CLM objective", "maximize Σ log P(xi | x1..xi-1)   →   minimize negative log-likelihood"],
          ["GPT greedy sequence prob", "P = P(w1) × P(w2|w1) × ... × P(wn|w1..wn-1)"],
          ["Perplexity", "PP = P(w1..wN)^(-1/N) = exp(H)   where H = cross-entropy per token"],
          ["Causal mask", "QK^T upper-triangle set to -∞ → after softmax = 0 → no future leakage"],
          ["BPE merge rule", "Merge pair with highest raw frequency. WordPiece: max freq(a,b)/(freq(a)×freq(b))"],
          ["LoRA update", "W' = W + ΔW = W + A×B,   A∈R^(d×r), B∈R^(r×k),  r≪min(d,k)"],
          ["LoRA trainable params", "d×r + r×k   vs   d×k (full fine-tuning)"],
          ["LoRA init", "A ~ Gaussian(0, σ²),  B = 0   →   ΔW=0 at start"],
          ["Adapter param count", "Full: d×d.  Adapter: 2(d×m).  Example: d=1024,m=24 → 49K vs 1M"],
          ["Quantization scale factor", "S = max_abs / (2^(bits-1) - 1).  4-bit: denominator = 7"],
          ["Quantization formula", "Q(x) = round(x / S)"],
          ["De-quantization", "De-Q(x_int) = x_int × S   (reconstruction error = |original - De-Q|)"],
          ["QLoRA formula", "W' = Quantized(W) + A×B.  Only A,B trained; Quantized(W) frozen."],
          ["MoE gating", "G(x) = Softmax(x · W_r),  x=token embedding, W_r=router weights"],
          ["MoE output", "Y = Σ_i G(x)_i × E_i(x)   (sum over top-k selected experts only)"],
          ["GPT-1 params (total)", "~117M = 31.3M (embed) + 56.4M (FFN×12 blocks) + 27.6M (attn×12 blocks)"],
          ["T5 C4 dataset", "750 GB, 300M docs, 156B tokens, SentencePiece vocab 32K"],
        ],
        [3200, 6160]
      ),

      new Paragraph({ spacing: { before: 300, after: 0 }, alignment: AlignmentType.CENTER,
        children: [t("All answers derived from DS357 Jan-April 2026 lecture slides. Good luck tomorrow!", { italics: true, size: 19, color: "595959" })]
      }),
    ]
  }]
});

Packer.toBuffer(doc).then(buf => {
  const outputDir = path.join(__dirname, 'outputs');
  fs.mkdirSync(outputDir, { recursive: true });
  const outputPath = path.join(outputDir, 'LLM_EndSem_QandA.docx');
  fs.writeFileSync(outputPath, buf);
  console.log(`Done! File saved to: ${outputPath}`);
});
