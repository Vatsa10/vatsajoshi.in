export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO, for <time> + JSON-LD
  dateLabel: string; // display
  readMins: number;
  category: string;
  tags: string[];
  html: string;
};

// Hand-written articles. Bodies are trusted HTML (authored here, no user input),
// rendered with dangerouslySetInnerHTML and styled by `.prose` in globals.css.
export const POSTS: Post[] = [
  {
    slug: "self-adaptive-context-rag",
    title: "Self Adaptive Context RAG",
    description:
      "A RAG system that adapts to the query and corrects its own reasoning — adaptive web scraping, FAISS/ChromaDB retrieval, and a two-stage self-correcting LLM that critiques and improves its first answer.",
    date: "2026-06-15",
    dateLabel: "15 Jun 2026",
    readMins: 10,
    category: "RAG",
    tags: ["RAG", "Self-Correction", "Vector Search", "Web Scraping", "FAISS", "LLM"],
    html: `
<p>Retrieval-Augmented Generation (RAG) pairs the recall of search systems with the language understanding of LLMs. This is an advanced take I call <strong>Self Adaptive Context RAG</strong> — a system that retrieves relevant information, adapts its context understanding to the query, and corrects its own reasoning.</p>
<p>Source code (Colab): <a href="https://colab.research.google.com/drive/17oeMm-LCJNgjQmYaqNjN10ww1vGqxa8v?usp=sharing" target="_blank" rel="noopener noreferrer">open the notebook</a>.</p>

<h2>The problem with traditional RAG</h2>
<ul>
  <li>Static retrieval that doesn't adapt to query complexity</li>
  <li>Limited context understanding on real-time information</li>
  <li>No self-correction — errors propagate</li>
  <li>Poor integration between web scraping and vector databases</li>
</ul>
<p>This system tackles all four with an architecture that adapts to query type and self-corrects.</p>

<h2>Architecture: five components</h2>
<h3>1. Intelligent web scraper</h3>
<ul>
  <li>Dual methods — HTTP requests <em>and</em> Selenium WebDriver</li>
  <li>MD5-based caching with configurable expiry</li>
  <li>Priority URL selection — reputable news sources first</li>
  <li>Adaptive retry: falls back when one method fails</li>
</ul>
<pre><code>class WebScraper:
    def __init__(self):
        self.session = requests.Session()
        self.driver = None
        os.makedirs(config.cache_dir, exist_ok=True)</code></pre>
<h3>2. Advanced text chunker</h3>
<ul>
  <li>Token-aware chunking for accurate length</li>
  <li>Overlap strategy for context continuity</li>
  <li>Metadata preservation (source, timestamps)</li>
</ul>
<h3>3. Embedding manager</h3>
<p>Powered by SentenceTransformer — batch processing for throughput, with robust handling of empty or malformed text.</p>
<h3>4. Vector database</h3>
<ul>
  <li>FAISS and ChromaDB support</li>
  <li>Hash-based duplicate detection</li>
  <li>Similarity-threshold filtering — only genuinely relevant hits</li>
  <li>Persistent storage across sessions</li>
</ul>
<h3>5. Self-correcting LLM interface</h3>
<p>The centerpiece: a two-stage reasoning process — an initial answer, then a critical self-revision.</p>

<h2>The self-correction innovation</h2>
<p><strong>Stage 1 — initial reasoning:</strong></p>
<pre><code>def _create_reasoning_prompt(self, query, context):
    return f"""
    You are an expert AI assistant with access to relevant information.
    Context Information:
    {context}
    User Question: {query}
    Instructions:
    1. Analyze the provided context carefully
    2. Identify key information relevant to the question
    3. Reason through the problem step by step
    4. Provide a well-structured, comprehensive answer
    """</code></pre>
<p><strong>Stage 2 — self-correction:</strong> the system critiques its own answer for factual accuracy, completeness, logical consistency and proper context use, then emits an improved final answer that fixes errors, fills gaps and sharpens structure. This dual pass measurably lifts answer quality and cuts hallucinations.</p>

<h2>Real-world performance</h2>
<p><strong>Query:</strong> "Did a plane crash in Ahmedabad?"</p>
<ul>
  <li>Processing time: 123.24s · Pages scraped: 9</li>
  <li>Chunks generated: 54 · Relevant chunks retrieved: 5</li>
  <li>Similarity scores: 0.662, 0.662, 0.662</li>
</ul>
<p>It correctly surfaced a real-time incident — an aircraft losing altitude shortly after departure and crashing into Meghani Nagar — pulled live from current sources.</p>
<p><strong>Query:</strong> "What's going on with Trump and Musk?" — 180.69s, 5 pages, 22 chunks, 5 retrieved (scores ~0.65), synthesizing a multi-source analysis of recent developments.</p>

<h2>Implementation highlights</h2>
<p>Centralized configuration:</p>
<pre><code>@dataclass
class Config:
    embedding_model_name: str = "all-MiniLM-L6-v2"
    llm_model_name: str = "deepseek-r1:14b"
    max_tokens: int = 4096
    chunk_size: int = 256
    top_k_retrieval: int = 5
    similarity_threshold: float = 0.15</code></pre>
<p>The pipeline runs fully asynchronously:</p>
<pre><code>async def process_query(self, query, use_web_search=True):
    scraped_data = await self.scraper.search_and_scrape(query)
    embeddings = self.embedder.embed_texts(texts)
    self.vector_db.add_documents(all_chunks, embeddings)
    relevant = self.vector_db.search(query_embedding, config.top_k_retrieval)</code></pre>
<p>Resilience throughout: timeout management, retry with exponential backoff, graceful degradation to cached results, and proper cleanup of Selenium drivers and connections.</p>

<h2>Optimizations</h2>
<ul>
  <li>MD5 content hashing avoids duplicate processing; 48h configurable cache; persistent vectors</li>
  <li>Batched embeddings (64 default), asyncio-parallel scraping, streaming for memory</li>
</ul>

<h2>Lessons learned</h2>
<ul>
  <li><strong>Context quality over quantity</strong> — a few highly-relevant chunks beat many loose ones; the 0.15 threshold was tuned through testing.</li>
  <li><strong>Self-correction is game-changing</strong> — two-stage reasoning consistently beats single-pass, worth the extra compute.</li>
  <li><strong>Robustness matters</strong> — real web scraping is unpredictable; requests → Selenium → cache fallbacks are essential.</li>
  <li><strong>Monitoring is crucial</strong> — logging similarity scores, chunk counts and timings makes optimization tractable.</li>
</ul>

<h2>Conclusion</h2>
<p>Self Adaptive Context RAG combines adaptive scraping, sophisticated text processing, vector retrieval and self-correcting reasoning into accurate, contextual answers — handling real-time information without sacrificing accuracy. The future of AI isn't only bigger models; it's smarter systems that adapt and correct themselves. Notebook: <a href="https://colab.research.google.com/drive/17oeMm-LCJNgjQmYaqNjN10ww1vGqxa8v?usp=sharing" target="_blank" rel="noopener noreferrer">open in Colab</a>.</p>
`,
  },
  {
    slug: "cut-llm-pipeline-cost-25-percent",
    title: "Cutting an LLM Pipeline 25% on 80 Lakh Judgments",
    description:
      "How collapsing a seven-stage LLM pipeline into two Gemini-2.5-Flash-Lite calls cut legal NER extraction cost by 25% across an 80-lakh judgment corpus — without losing accuracy.",
    date: "2026-05-18",
    dateLabel: "18 May 2026",
    readMins: 6,
    category: "ENGINEERING",
    tags: ["LLM", "Cost Optimization", "Gemini", "NER", "Production"],
    html: `
<p>The first version worked. That was the problem. A seven-stage LLM pipeline extracted named entities from Indian court judgments at acceptable accuracy — and at a cost that scaled linearly with a corpus of <strong>80 lakh documents</strong>. Seven model calls per document is seven times the bill, seven times the latency, and seven places for the chain to break.</p>
<p>This is the story of getting that down to two calls on Gemini-2.5-Flash-Lite while <em>improving</em> reliability.</p>
<h2>Why seven stages existed in the first place</h2>
<p>Each stage did one "clean" job: detect parties, then dates, then statutes, then citations, and so on. It read well on a whiteboard. In production it meant the same 4,000-token judgment was tokenized and shipped to the model seven times. The model re-read the entire document at every stage to extract one field.</p>
<p>The hidden cost was input tokens, not output tokens. We were paying to re-send context the model had already seen.</p>
<h2>The two-call architecture</h2>
<p>The rewrite folded the seven extraction prompts into a single structured-output call that returns every entity type at once, followed by one verification call that checks the structured result against the source. The model reads the document once, emits a typed JSON object, and a second pass validates it.</p>
<ul>
  <li><strong>Call 1 — Extract.</strong> One prompt, one JSON schema covering all entity types. Structured output forces the shape, so there is nothing to parse heuristically.</li>
  <li><strong>Call 2 — Verify.</strong> A cheaper grounding pass that confirms each extracted value actually appears in (or is supported by) the source text, and flags anything it cannot ground.</li>
</ul>
<h2>Where the 25% came from</h2>
<p>Most of the saving was eliminating redundant input tokens — five fewer full-document reads per judgment. Switching the heavy reasoning stages to Flash-Lite captured the rest. The verification call is small and cheap relative to a full extraction, so adding it back did not erase the win.</p>
<blockquote>Counting calls is the wrong mental model. Count tokens, and specifically count how many times you re-send the same context.</blockquote>
<h2>What it cost in accuracy — nothing</h2>
<p>The fear with collapsing stages is that a single prompt juggling many entity types degrades each one. It did not, because structured output gives the model a stable scaffold to fill, and the verification pass catches the failure mode that actually matters in legal text: <strong>hallucinated values that were never in the document</strong>.</p>
<h2>Takeaways</h2>
<ul>
  <li>Granular, one-job-per-call pipelines optimize for readability, not for the bill.</li>
  <li>Re-sending context is the silent cost center. Consolidate reads before you consolidate logic.</li>
  <li>A cheap verification pass buys back the reliability you'd otherwise lose by merging stages.</li>
  <li>Model tiering (Flash-Lite for the bulk, a stronger model only where needed) compounds the saving.</li>
</ul>
<p>Two calls, 25% cheaper, and easier to reason about. The simplest pipeline that holds is almost always fewer stages than the first design suggests.</p>
`,
  },
  {
    slug: "grounded-extraction-98-percent-zero-failure",
    title: "Grounded Extraction: Getting to 98% Zero-Failure at Scale",
    description:
      "DB/CSV grounding and windowed precedent extraction took a legal extraction system to 98% document-level zero-failure across 40 lakh test rows. Here's the architecture.",
    date: "2026-04-26",
    dateLabel: "26 Apr 2026",
    readMins: 7,
    category: "ARCHITECTURE",
    tags: ["RAG", "Grounding", "Reliability", "LLM", "Evaluation"],
    html: `
<p>"Mostly correct" is a failing grade when the output feeds a legal workflow. The target was <strong>document-level zero-failure</strong>: every field on a document either correct or explicitly flagged — never silently wrong. We hit 98% across <strong>40 lakh test rows</strong>. This is how.</p>
<h2>Zero-failure is not the same as accuracy</h2>
<p>A 95%-accurate field that lies confidently 5% of the time is worse than one that abstains. Zero-failure reframes the goal: it is acceptable to say "I don't know," and unacceptable to invent. Every design choice below trades raw coverage for honesty.</p>
<h2>Grounding against structured sources</h2>
<p>Free-text LLM extraction drifts. Grounding it against a database or CSV of known values pins it down. Instead of asking the model to <em>recall</em> a court name or statute, we constrain it to <em>select</em> from a canonical list, and reject anything outside it.</p>
<ul>
  <li>Canonical entities (courts, judges, statutes) live in a DB/CSV the model must map to.</li>
  <li>An extracted value with no match is not "close enough" — it is flagged for review.</li>
  <li>This converts a generation problem into a constrained matching problem, which is far easier to verify.</li>
</ul>
<h2>Windowed precedent extraction</h2>
<p>Long judgments blow past comfortable context limits and bury the model's attention. Rather than feed an entire document and hope, we slide a window over it, extract within each window, and merge. Precedents and citations — which cluster in specific sections — get found because the relevant window is small enough for the model to read carefully.</p>
<h2>The verification ledger</h2>
<p>Every extracted value carries provenance: where in the source it came from, and whether it grounded to a canonical record. A value that cannot point back to evidence is downgraded to "needs review" rather than emitted as fact. That single rule is most of the zero-failure number.</p>
<blockquote>A system that knows what it doesn't know is more valuable than one that's slightly more accurate and silent about its mistakes.</blockquote>
<h2>Measuring it honestly</h2>
<p>40 lakh rows is enough that anecdotes don't matter — distributions do. We tracked failure as "emitted a wrong value without a flag," not "got something wrong." Under that definition, the 2% residual is almost entirely flagged-for-review, not silent errors.</p>
<h2>Takeaways</h2>
<ul>
  <li>Ground generation against canonical data; turn recall into constrained selection.</li>
  <li>Window long documents so attention stays sharp where the signal lives.</li>
  <li>Attach provenance to every value and abstain when it's missing.</li>
  <li>Define your metric as <em>silent</em> failures — that's the number users actually feel.</li>
</ul>
`,
  },
  {
    slug: "fine-tuning-qwen-low-resource-translation",
    title: "Full Fine-Tuning Qwen3.5-0.8B for Hindi → Gujarati Translation",
    description:
      "A full-parameter fine-tune of Qwen3.5-0.8B for Hindi→Gujarati translation on AI4Bharat IN22-Conv — instruction formatting, loss masking, bf16, gradient accumulation, and Hugging Face Accelerate.",
    date: "2026-03-09",
    dateLabel: "9 Mar 2026",
    readMins: 9,
    category: "ML",
    tags: ["Fine-Tuning", "Qwen", "Translation", "Hugging Face", "Accelerate", "NLP"],
    html: `
<p>Large Language Models show strong cross-lingual ability, but performance on low-resource pairs stays suboptimal without targeted fine-tuning. Indian-language translation is especially hard: morphological diversity, script differences, and limited high-quality parallel corpora.</p>
<p>This project instruction-tunes the <strong>Qwen3.5-0.8B</strong> causal language model for Hindi → Gujarati translation on the AI4Bharat <strong>IN22-Conv</strong> conversational dataset, using PyTorch, Hugging Face Transformers and Accelerate for efficient single-GPU fine-tuning.</p>
<p>Repository: <a href="https://github.com/Vatsa10/Hindi2Guj-Qwen3.5" target="_blank" rel="noopener noreferrer">github.com/Vatsa10/Hindi2Guj-Qwen3.5</a></p>

<h2>Model architecture</h2>
<p>The base is Qwen3.5-0.8B, a compact decoder-only transformer:</p>
<ul>
  <li>Transformer decoder stack, ~0.8B parameters</li>
  <li>Causal self-attention</li>
  <li>Rotary positional embeddings</li>
  <li>Instruction-tuned tokenizer vocabulary</li>
</ul>
<p>Loaded via <code>AutoModelForCausalLM.from_pretrained("Qwen/Qwen3.5-0.8B")</code>. Because Qwen is a causal LM rather than encoder-decoder, translation is framed as an <strong>instruction-following generation</strong> task instead of a traditional seq2seq pipeline — the emerging paradigm where LLMs translate through prompt conditioning rather than explicit encoder-decoder models like T5 or NLLB.</p>

<h2>Dataset</h2>
<p>Training uses AI4Bharat IN22-Conv, a multilingual conversational corpus with aligned utterances across 22 Indian languages. Two fields are extracted:</p>
<ul>
  <li><code>hin_Deva</code> → Hindi source</li>
  <li><code>guj_Gujr</code> → Gujarati target</li>
</ul>
<p>Pipeline: load via HuggingFace Datasets, filter rows containing both Hindi and Gujarati, shuffle with a fixed seed, then create a train/validation split.</p>
<ul>
  <li>~1,500 aligned sentence pairs</li>
  <li>Conversational-style sentences</li>
  <li>Devanagari → Gujarati script mapping</li>
</ul>
<p>Because the dataset is small, multiple epochs are used to allow enough gradient updates.</p>

<h2>Instruction formatting</h2>
<p>Rather than training on raw sentence pairs, each row is converted into a chat-style instruction prompt:</p>
<pre><code>&lt;|im_start|&gt;user
Translate the following Hindi sentence to Gujarati.
Hindi: {src}
Gujarati:&lt;|im_end|&gt;
&lt;|im_start|&gt;assistant
{tgt}&lt;|im_end|&gt;</code></pre>
<p>This mirrors instruction tuning, so the model learns translation as a task instruction. It stays compatible with chat-tuned LLMs, improves inference consistency, and aligns with Qwen's conversational token structure.</p>

<h2>Loss masking strategy</h2>
<p>Only the target Gujarati tokens contribute to the loss. Prompt tokens are masked with the standard cross-entropy ignore index:</p>
<pre><code>labels[:prompt_len] = -100</code></pre>
<p>This stops the model from learning to reproduce the prompt and focuses it entirely on generating the correct Gujarati. Padding tokens are excluded from the loss too.</p>

<h2>Training configuration</h2>
<p>This is <strong>full-parameter fine-tuning</strong> — every weight is updated.</p>
<ul>
  <li>Model: Qwen3.5-0.8B · Max sequence length: 256</li>
  <li>Batch size: 2 · Gradient accumulation: 4 → effective batch 8 per step</li>
  <li>Learning rate: 2e-5 · Scheduler: cosine decay with warmup (ratio 0.1)</li>
  <li>Epochs: 3+ · Optimizer: AdamW</li>
  <li>Mixed precision: bfloat16 — cuts VRAM while staying numerically stable on modern GPUs</li>
</ul>

<h2>Distributed training infrastructure</h2>
<p>Hugging Face Accelerate is the orchestration layer, handling device placement, gradient accumulation, mixed precision, multi-GPU compatibility and optional DeepSpeed integration:</p>
<pre><code>accelerator = Accelerator(gradient_accumulation_steps=4)
model, dataloaders, optimizer, scheduler = accelerator.prepare(...)</code></pre>
<p>The same script then runs unchanged on a single GPU, multi-GPU, or a distributed cluster — no manual CUDA handling.</p>

<h2>Training loop &amp; validation</h2>
<p>Each step does the standard transformer pattern: forward pass, cross-entropy loss, backprop, gradient clipping, optimizer step, scheduler update. Gradient accumulation is wrapped via <code>accelerator.accumulate(model)</code>, enabling larger effective batches without more GPU memory. After each epoch the model is evaluated on the validation split, with loss averaged across processes via <code>accelerator.reduce(...)</code> for correct aggregation in distributed runs.</p>

<h2>Inference</h2>
<p>Inference reuses the same prompt template, with beam search for quality (<code>max_new_tokens=200</code>, <code>num_beams=4</code>):</p>
<pre><code>Input:  आप कहाँ जा रहे हैं?
Output: તમે ક્યાં જઈ રહ્યા છો?</code></pre>

<h2>Key engineering observations</h2>
<ul>
  <li>Instruction formatting significantly stabilizes translation output.</li>
  <li>Gradient accumulation enables training on limited VRAM.</li>
  <li>Cosine LR scheduling improves convergence.</li>
  <li>Loss masking is critical to prevent prompt memorization.</li>
</ul>
<p>Even with a small dataset, the model learns meaningful Hindi → Gujarati mappings.</p>

<h2>Future work</h2>
<ul>
  <li>Parameter-efficient fine-tuning (LoRA / QLoRA)</li>
  <li>Larger Hindi-Gujarati parallel datasets</li>
  <li>BLEU / chrF automatic evaluation</li>
  <li>RL for translation refinement</li>
  <li>Deployment as a translation microservice</li>
  <li>Multilingual fine-tuning across several Indic pairs for cross-lingual transfer</li>
</ul>

<h2>Conclusion</h2>
<p>Combining Qwen3.5-0.8B, AI4Bharat's multilingual data, and Hugging Face training infrastructure, it's possible to build targeted Indian-language translation systems on modest hardware — a real step toward regional-language accessibility in AI. Code: <a href="https://github.com/Vatsa10/Hindi2Guj-Qwen3.5" target="_blank" rel="noopener noreferrer">github.com/Vatsa10/Hindi2Guj-Qwen3.5</a>.</p>
`,
  },
  {
    slug: "multi-agent-orchestration-that-scales",
    title: "Multi-Agent Orchestration That Actually Scales",
    description:
      "Config-driven multi-agent systems beat hard-coded chains. Lessons from routing requests across dozens of specialist agents — when to add an agent, and when not to.",
    date: "2026-06-09",
    dateLabel: "9 Jun 2026",
    readMins: 5,
    category: "AGENTS",
    tags: ["Agentic AI", "Multi-Agent", "LangGraph", "Orchestration", "LLM"],
    html: `
<p>Most "multi-agent" systems are a single prompt wearing a costume. Real orchestration earns its complexity only when work genuinely fans out to specialists and the routing between them is dynamic. Here's what held up building one that routes across dozens of agents.</p>
<h2>Routing is the product</h2>
<p>The agents are the easy part — each is a focused prompt plus tools. The hard, valuable part is deciding <em>which</em> agent handles a request, in what order, and when to stop. Get routing wrong and 42 great agents produce confidently wrong answers fast.</p>
<h2>Config over code</h2>
<p>Hard-coding the graph means every new capability is a code change, a review, a deploy. Declaring agents and routes in YAML means adding a specialist is a config edit. The orchestrator reads the config and builds the graph at runtime.</p>
<ul>
  <li>Each agent: a name, a role prompt, its tools, and the conditions under which it's eligible.</li>
  <li>Routing rules live beside the agents, not buried in control flow.</li>
  <li>New department? New YAML block. No orchestrator rewrite.</li>
</ul>
<h2>Conditional routing, not fixed chains</h2>
<p>A fixed A→B→C chain wastes calls when B wasn't needed and breaks when the request doesn't fit the chain. Conditional routing — the kind LangGraph models cleanly — sends each request only through the nodes it needs, with explicit edges for the branches.</p>
<blockquote>Add an agent when a request type is consistently handled badly by every existing one. Not before.</blockquote>
<h2>The failure modes nobody warns you about</h2>
<ul>
  <li><strong>Loops.</strong> Agents handing work back and forth. Cap hops and make the stop condition explicit.</li>
  <li><strong>Lost context.</strong> Each hop is a chance to drop state. Pass a structured scratchpad, not free text.</li>
  <li><strong>Cost blow-ups.</strong> Every hop is a model call. Route to fewer, better-targeted agents.</li>
</ul>
<h2>Takeaways</h2>
<ul>
  <li>Spend your design budget on routing, not on more agents.</li>
  <li>Declare the system in config so capabilities are edits, not deploys.</li>
  <li>Prefer conditional graphs over fixed chains; cap hops and define the stop.</li>
  <li>Only add an agent that closes a real, repeated gap.</li>
</ul>
`,
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
