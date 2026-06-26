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
const RAW_POSTS: Post[] = [
  {
    slug: "local-graphrag-ollama-neo4j-qdrant",
    title: "Building a 100% Local GraphRAG with Ollama, Neo4j, Qdrant & LangExtract",
    description:
      "A fully local GraphRAG pipeline: extract a knowledge graph from raw text with LangExtract + Ollama, store it in Neo4j, index entities in Qdrant, and answer questions with graph-grounded retrieval — no cloud, no API keys.",
    date: "2026-06-20",
    dateLabel: "20 Jun 2026",
    readMins: 14,
    category: "GRAPHRAG",
    tags: ["GraphRAG", "Neo4j", "Qdrant", "Ollama", "Knowledge Graph", "RAG"],
    html: `
<p>Most RAG systems retrieve <em>chunks</em>. You split a document, embed the pieces, and pull back the passages nearest your query. It works until the answer lives in the <em>relationships</em> between facts rather than in any single passage. So I built a GraphRAG pipeline that runs <strong>100% locally</strong> — no cloud, no API keys — using Ollama for the models, LangExtract for extraction, Neo4j for the graph, and Qdrant for vector search.</p>
<p>Instead of storing text, it turns raw text into a knowledge graph, retrieves the most relevant <em>entities</em> by vector similarity, then expands outward through the graph to gather connected context. The model answers from structured facts, not fragmented prose. Here is the full architecture and the code that makes it run.</p>

<h2>Architecture at a glance</h2>
<p>The system has two flows. <strong>Ingestion</strong> converts text into a graph and a vector index. <strong>Query</strong> finds entry-point entities by similarity, traverses the graph around them, and hands the resulting subgraph to the LLM.</p>
<figure>
<svg viewBox="0 0 700 320" width="100%" font-family="'Space Mono', monospace">
<text x="20" y="28" font-size="12" fill="#56524a">INGEST</text>
<rect x="20" y="40" width="100" height="46" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<text x="70" y="67" font-size="12" fill="#17150F" text-anchor="middle">raw text</text>
<rect x="150" y="40" width="110" height="46" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<text x="205" y="61" font-size="12" fill="#17150F" text-anchor="middle">LangExtract</text>
<text x="205" y="77" font-size="12" fill="#56524a" text-anchor="middle">+ Ollama</text>
<rect x="290" y="40" width="130" height="46" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<text x="355" y="61" font-size="12" fill="#17150F" text-anchor="middle">entities +</text>
<text x="355" y="77" font-size="12" fill="#17150F" text-anchor="middle">relationships</text>
<rect x="450" y="20" width="110" height="42" fill="#17150F" stroke="#17150F" stroke-width="1.5"/>
<text x="505" y="46" font-size="12" fill="#F3F0E9" text-anchor="middle">Neo4j graph</text>
<rect x="450" y="78" width="110" height="42" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<text x="505" y="99" font-size="12" fill="#17150F" text-anchor="middle">embeddings</text>
<text x="505" y="113" font-size="11" fill="#56524a" text-anchor="middle">per entity</text>
<rect x="590" y="78" width="90" height="42" fill="#17150F" stroke="#17150F" stroke-width="1.5"/>
<text x="635" y="103" font-size="12" fill="#F3F0E9" text-anchor="middle">Qdrant</text>
<line x1="120" y1="63" x2="148" y2="63" stroke="#17150F" stroke-width="1.5"/><polygon points="148,63 140,59 140,67" fill="#17150F"/>
<line x1="260" y1="63" x2="288" y2="63" stroke="#17150F" stroke-width="1.5"/><polygon points="288,63 280,59 280,67" fill="#17150F"/>
<line x1="420" y1="55" x2="448" y2="42" stroke="#17150F" stroke-width="1.5"/><polygon points="448,42 439,43 443,50" fill="#17150F"/>
<line x1="420" y1="70" x2="448" y2="92" stroke="#17150F" stroke-width="1.5"/><polygon points="448,92 439,86 437,94" fill="#17150F"/>
<line x1="560" y1="99" x2="588" y2="99" stroke="#17150F" stroke-width="1.5"/><polygon points="588,99 580,95 580,103" fill="#17150F"/>
<text x="20" y="180" font-size="12" fill="#56524a">QUERY</text>
<rect x="20" y="194" width="100" height="46" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<text x="70" y="221" font-size="12" fill="#17150F" text-anchor="middle">question</text>
<rect x="150" y="194" width="110" height="46" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<text x="205" y="221" font-size="12" fill="#17150F" text-anchor="middle">embed</text>
<rect x="290" y="194" width="120" height="46" fill="#17150F" stroke="#17150F" stroke-width="1.5"/>
<text x="350" y="215" font-size="12" fill="#F3F0E9" text-anchor="middle">Qdrant</text>
<text x="350" y="231" font-size="11" fill="#a39d8e" text-anchor="middle">node ids</text>
<rect x="440" y="194" width="120" height="46" fill="#17150F" stroke="#17150F" stroke-width="1.5"/>
<text x="500" y="215" font-size="12" fill="#F3F0E9" text-anchor="middle">Neo4j</text>
<text x="500" y="231" font-size="11" fill="#a39d8e" text-anchor="middle">traverse</text>
<rect x="590" y="194" width="90" height="46" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<text x="635" y="221" font-size="12" fill="#17150F" text-anchor="middle">LLM</text>
<line x1="120" y1="217" x2="148" y2="217" stroke="#17150F" stroke-width="1.5"/><polygon points="148,217 140,213 140,221" fill="#17150F"/>
<line x1="260" y1="217" x2="288" y2="217" stroke="#17150F" stroke-width="1.5"/><polygon points="288,217 280,213 280,221" fill="#17150F"/>
<line x1="410" y1="217" x2="438" y2="217" stroke="#17150F" stroke-width="1.5"/><polygon points="438,217 430,213 430,221" fill="#17150F"/>
<line x1="560" y1="217" x2="588" y2="217" stroke="#17150F" stroke-width="1.5"/><polygon points="588,217 580,213 580,221" fill="#17150F"/>
<text x="350" y="285" font-size="12" fill="#56524a" text-anchor="middle">graph-grounded context, not chunks</text>
</svg>
<figcaption>Two flows over one shared store: ingestion builds the graph + vector index; a query retrieves entities, expands the subgraph, and answers from it.</figcaption>
</figure>

<h2>Why a graph instead of chunks</h2>
<p>Chunk retrieval throws away structure. "Lisinopril 10mg daily for hypertension" becomes a passage; the fact that <em>Lisinopril → dosage → 10mg</em> and <em>Lisinopril → condition → hypertension</em> is implicit. GraphRAG makes those edges explicit. At query time the system can do multi-hop traversal — start at one entity, walk to its dosage, frequency, and condition — and assemble context that no single chunk contained. For domains where relationships matter more than passages — healthcare, finance, legal, enterprise knowledge — this is the difference between a plausible answer and a correct one.</p>

<h2>Setup and configuration</h2>
<p>The constructor wires up every dependency: Neo4j and Qdrant clients, the Ollama client for embeddings, and the model/dimension knobs. Everything sensitive comes from environment variables, and nothing leaves the machine.</p>
<pre><code>def __init__(self, env_path: str = ".env", ollama_model_extract: str = "gemma3:latest",
        ollama_model_answer: str = "gemma3:latest", ollama_embedding_model: str = "embeddinggemma:latest",
        ollama_host: str | None = None, vector_dimension: int = 768):
    load_dotenv(env_path)
    self.qdrant_key = os.getenv("QDRANT_KEY")
    self.qdrant_url = os.getenv("QDRANT_URL")
    self.neo4j_uri = os.getenv("NEO4J_URI")
    self.neo4j_username = os.getenv("NEO4J_USERNAME")
    self.neo4j_password = os.getenv("NEO4J_PASSWORD")

    self.neo4j_driver = GraphDatabase.driver(
        self.neo4j_uri, auth=(self.neo4j_username, self.neo4j_password))
    self.qdrant_client = QdrantClient(url=self.qdrant_url, api_key=self.qdrant_key)
    self.ollama_client = ollama.Client(host=ollama_host) if ollama_host else ollama.Client()
    self.ollama_url = ollama_host or os.environ.get("OLLAMA_HOST", "http://localhost:11434")
    self.ollama_model_extract = ollama_model_extract
    self.ollama_model_answer = ollama_model_answer
    self.ollama_embedding_model = ollama_embedding_model
    self.vector_dimension = vector_dimension</code></pre>

<h2>Extraction: text to entities with LangExtract</h2>
<p>LangExtract is the piece that makes this practical. Rather than asking a model to emit free-form JSON and praying it parses, you give it a prompt description plus few-shot examples, and it returns typed extractions. The trick I lean on is the <code>medication_group</code> attribute: every detail (dosage, frequency, condition) carries the group of the medication it belongs to, which is what lets me reconstruct relationships later.</p>
<pre><code>def extract_graph_components(self, raw_data: str):
    prompt_description = textwrap.dedent("""
        Extract medications with their details, using attributes to group related information:
        1. Extract entities in the order they appear in the text
        2. Each entity must have a 'medication_group' attribute linking it to its medication
        3. All details about a medication should share the same medication_group value
        """).strip()

    examples = [
        lx.data.ExampleData(
            text="Patient takes Aspirin 100mg daily for heart health and Simvastatin 20mg at bedtime.",
            extractions=[
                lx.data.Extraction(extraction_class="medication", extraction_text="Aspirin",
                    attributes={"medication_group": "Aspirin"}),
                lx.data.Extraction(extraction_class="dosage", extraction_text="100mg",
                    attributes={"medication_group": "Aspirin"}),
                lx.data.Extraction(extraction_class="frequency", extraction_text="daily",
                    attributes={"medication_group": "Aspirin"}),
                lx.data.Extraction(extraction_class="condition", extraction_text="heart health",
                    attributes={"medication_group": "Aspirin"}),
                lx.data.Extraction(extraction_class="medication", extraction_text="Simvastatin",
                    attributes={"medication_group": "Simvastatin"}),
            ],
        )
    ]

    result = lx.extract(
        text_or_documents=raw_data, prompt_description=prompt_description, examples=examples,
        model_id=self.ollama_model_extract, model_url=self.ollama_url,
        resolver_params={"format_handler": lx_ollama.OLLAMA_FORMAT_HANDLER},
        max_char_buffer=4000, show_progress=True,
    )
    return self._convert_extractions_to_graph(result.extractions)</code></pre>

<h2>From flat extractions to nodes and edges</h2>
<p>LangExtract returns a flat list. This step groups by <code>medication_group</code>, picks the medication as the anchor node, mints a UUID per unique entity, and emits an edge from the anchor to each detail typed by its extraction class. Those UUIDs are the shared key that ties Neo4j and Qdrant together.</p>
<pre><code>def _convert_extractions_to_graph(self, extractions: list):
    groups: dict[str, list] = {}
    for ext in extractions:
        if not ext.attributes or "medication_group" not in ext.attributes:
            continue
        groups.setdefault(ext.attributes["medication_group"], []).append(ext)

    nodes: dict[str, str] = {}
    relationships: list[dict] = []
    for group_name, group_extractions in groups.items():
        anchor_ext = next((e for e in group_extractions if e.extraction_class == "medication"), None)
        anchor_text = anchor_ext.extraction_text if anchor_ext else group_name
        if anchor_text not in nodes:
            nodes[anchor_text] = str(uuid.uuid4())
        for ext in group_extractions:
            if ext is anchor_ext:
                continue
            target_text = ext.extraction_text
            if target_text not in nodes:
                nodes[target_text] = str(uuid.uuid4())
            relationships.append({"source": nodes[anchor_text],
                                  "target": nodes[target_text], "type": ext.extraction_class})
    return nodes, relationships</code></pre>

<h2>Persisting the graph in Neo4j</h2>
<p>Each entity becomes an <code>:Entity</code> node keyed by its UUID; each relationship becomes a native edge whose label is the semantic type (DOSAGE, FREQUENCY, CONDITION) rather than a generic "RELATED". That makes later Cypher both readable and selective.</p>
<pre><code>def ingest_to_neo4j(self, nodes: dict, relationships: list):
    with self.neo4j_driver.session() as session:
        for name, node_id in nodes.items():
            session.run("CREATE (n:Entity {id: $id, name: $name})", id=node_id, name=name)
        for relationship in relationships:
            rel_type = self._sanitize_relationship_type(relationship["type"])
            session.run(
                "MATCH (a:Entity {id: $source_id}), (b:Entity {id: $target_id}) "
                f"CREATE (a)-[:{rel_type} {{type: $type}}]->(b)",
                source_id=relationship["source"], target_id=relationship["target"],
                type=relationship["type"])
    return nodes</code></pre>
<p>One sharp edge here: Cypher relationship types cannot be parameterized, so they have to be interpolated into the query string. Since the type came from an LLM, that is an injection risk. The sanitizer forces it to a safe UPPER_SNAKE_CASE identifier before it ever touches the query.</p>
<pre><code>@staticmethod
def _sanitize_relationship_type(raw_type: str) -> str:
    safe = "".join(ch if ch.isalnum() else "_" for ch in raw_type.strip())
    safe = safe.upper().strip("_") or "RELATIONSHIP"
    if safe[0].isdigit():
        safe = f"REL_{safe}"
    return safe</code></pre>
<blockquote>Any time LLM output reaches a query string, treat it as hostile. Sanitize to a strict character class before interpolation.</blockquote>

<h2>Embedding entities, not documents</h2>
<p>This is the design choice that defines the system: I embed entity <em>names</em>, not text chunks. Each vector represents a concept. The payload stored in Qdrant carries the Neo4j node id, so a vector hit maps straight back to a graph node.</p>
<pre><code>def ollama_embeddings(self, text: str) -> list[float]:
    response = self.ollama_client.embeddings(model=self.ollama_embedding_model, prompt=text)
    return response["embedding"]

def ingest_to_qdrant(self, collection_name: str, raw_data: str, node_id_mapping: dict):
    names = list(node_id_mapping.keys())
    embeddings = [self.ollama_embeddings(name) for name in names]
    self.qdrant_client.upsert(
        collection_name=collection_name,
        points=[{"id": str(uuid.uuid4()), "vector": embedding,
                 "payload": {"id": node_id_mapping[name], "name": name}}
                for name, embedding in zip(names, embeddings)])</code></pre>

<h2>Retrieval: similarity then traversal</h2>
<p>At query time the question is embedded and searched in Qdrant, which returns graph node ids — concept entry points, not passages. Those ids drive a Neo4j traversal that pulls each matched entity plus its one- and two-hop neighborhood, so the context includes facts vector search never directly matched.</p>
<pre><code>def retriever_search(self, collection_name: str, query: str, top_k: int = 5):
    retriever = QdrantNeo4jRetriever(
        driver=self.neo4j_driver, client=self.qdrant_client,
        collection_name=collection_name,
        id_property_external="id", id_property_neo4j="id")
    return retriever.search(query_vector=self.ollama_embeddings(query), top_k=top_k)

def fetch_related_graph(self, entity_ids: list):
    query = """
    MATCH (e:Entity)-[r1]-(n1)-[r2]-(n2)
    WHERE e.id IN $entity_ids
    RETURN e, r1 as r, n1 as related, r2, n2
    UNION
    MATCH (e:Entity)-[r]-(related)
    WHERE e.id IN $entity_ids
    RETURN e, r, related, null as r2, null as n2
    """
    with self.neo4j_driver.session() as session:
        result = session.run(query, entity_ids=entity_ids)
        subgraph = []
        for record in result:
            subgraph.append({"entity": record["e"], "relationship": record["r"],
                             "related_node": record["related"]})
            if record["r2"] and record["n2"]:
                subgraph.append({"entity": record["related"], "relationship": record["r2"],
                                 "related_node": record["n2"]})
    return subgraph</code></pre>

<h2>Formatting the subgraph for the LLM</h2>
<p>A graph is not a prompt. This step flattens the subgraph into a node list and readable triples like <em>Lisinopril dosage 10mg</em> — explicit statements the model can reason over directly.</p>
<pre><code>def format_graph_context(self, subgraph: list):
    nodes = set()
    edges = []
    for entry in subgraph:
        entity = entry["entity"]
        related = entry["related_node"]
        relationship = entry["relationship"]
        nodes.add(entity["name"])
        nodes.add(related["name"])
        edges.append(f"{entity['name']} {relationship['type']} {related['name']}")
    return {"nodes": list(nodes), "edges": edges}

def graphRAG_run(self, graph_context: dict, user_query: str):
    nodes_str = ", ".join(graph_context["nodes"])
    edges_str = "; ".join(graph_context["edges"])
    prompt = f"""
    You are an intelligent assistant with access to the following knowledge graph:
    Nodes: {nodes_str}
    Edges: {edges_str}
    Using this graph, answer the following question:
    User Query: "{user_query}"
    """
    response = chat(model=self.ollama_model_answer, messages=[
        {"role": "system", "content": "Provide the answer for the following question:"},
        {"role": "user", "content": prompt}])
    return response.message.content</code></pre>

<h2>The full pipeline</h2>
<p>Ingestion runs once; queries run against the prebuilt graph + index. <code>run_pipeline</code> ties retrieval, traversal, formatting, and generation together.</p>
<pre><code>def run_pipeline(self, raw_data: str, query: str, collection_name: str = "medicationGraphRAGstore"):
    # self.create_and_ingest(raw_data, query, collection_name)  # first run only
    retriever_result = self.retriever_search(collection_name, query)
    entity_ids = [item.content.split("'id': '")[1].split("'")[0]
                  for item in retriever_result.items]
    subgraph = self.fetch_related_graph(entity_ids)
    graph_context = self.format_graph_context(subgraph)
    return self.graphRAG_run(graph_context, query)</code></pre>

<h2>Does it actually work?</h2>
<p>I fed it a paragraph about a 62-year-old on six medications — Lisinopril, Metformin, Atorvastatin, Aspirin, Levothyroxine, Sertraline — with dosages, frequencies, and conditions tangled through the prose. Three representative queries:</p>
<p><strong>"List all medications related to cardiovascular conditions and their dosages."</strong></p>
<ul>
  <li>Aspirin — 81mg, daily (heart disease prevention)</li>
  <li>Atorvastatin — 40mg, at bedtime (high cholesterol)</li>
  <li>Lisinopril — 10mg, daily (hypertension)</li>
</ul>
<p><strong>"What medication is prescribed for hypothyroidism, and at what dose?"</strong> → Levothyroxine 75mcg, every morning.</p>
<p><strong>"Which medications does the patient take once daily versus twice daily?"</strong> → Once daily: Aspirin, Sertraline, Levothyroxine. Twice daily: Metformin. The model got the split right because the graph encoded each frequency edge explicitly — there was nothing to infer.</p>

<h2>What I would tune next</h2>
<ul>
  <li><strong>Entity resolution.</strong> Names are nodes, so "heart health" and "heart disease prevention" become distinct entities. A normalization pass would merge synonyms.</li>
  <li><strong>Traversal depth.</strong> Two hops is a sensible default; deeper walks add context but also noise. Cap it per query class.</li>
  <li><strong>Hybrid scoring.</strong> Combine vector similarity with graph centrality so well-connected entities rank higher.</li>
</ul>

<h2>Conclusion</h2>
<p>GraphRAG trades chunk retrieval for relationship retrieval, and running it entirely on Ollama, Neo4j, and Qdrant means the data, the models, and the infrastructure never leave your machine. LangExtract does the heavy lifting of turning prose into a typed graph; the rest is plumbing two databases together around shared ids. The payoff is answers grounded in explicit, traceable facts rather than fragments of text.</p>
<p>If you want the self-correcting, web-scraping take on retrieval, see <a href="/blog/self-adaptive-context-rag">Self Adaptive Context RAG</a>; for the vector-search internals underneath all of this, see <a href="/blog/faiss-hnsw-multilingual-dedup">FAISS HNSW for multilingual dedup</a>.</p>`,
  },
  {
    slug: "build-a-transformer-in-rust",
    title: "Building a Transformer from Scratch in Rust",
    description:
      "How I built a working transformer in Rust with no PyTorch and no autograd, hand-rolling tensors, scaled dot-product attention, and the full backward pass myself.",
    date: "2026-04-05",
    dateLabel: "5 Apr 2026",
    readMins: 11,
    category: "SYSTEMS",
    tags: ["Rust", "Transformers", "From Scratch", "Backprop", "Systems"],
    html: `<p>I wanted to know what a transformer actually <em>is</em>, not what an API returns when I call it. So I deleted the safety net. No PyTorch, no autograd, no NumPy. Just Rust, a flat <code>Vec&lt;f32&gt;</code>, and a stubborn refusal to let any gradient compute itself. The result became <strong>Rustformer</strong>, and it taught me more in three weeks than two years of <code>model.fit()</code> ever did.</p>
<p>This post walks through how I got there: the tensor layer, scaled dot-product attention, the manual backward pass, and the memory and performance tradeoffs that only show up once nothing is hidden from you.</p>

<h2>Why Rust, and what no-autograd forces you to learn</h2>
<p>Python lets you stay vague. You write the forward pass, call <code>.backward()</code>, and the framework quietly threads a computation graph behind your back. That convenience is exactly the thing standing between you and understanding. When there is no autograd, every gradient is a thing <em>you</em> must derive, store, and chain by hand. You cannot hand-wave the chain rule when the compiler will not let you forget a single shape.</p>
<p>Rust adds a second kind of honesty. Ownership means you decide who holds each buffer and when it dies. There is no hidden allocation, no garbage collector pausing under your loss curve. A matmul is a matmul: three nested loops you wrote, over memory you laid out. If it is slow, the profiler points at your code, not a C++ kernel you will never read.</p>
<blockquote><p>Removing autograd does not make the math harder. It makes the math <em>visible</em>. Every derivative you skipped learning becomes a function you now have to name.</p></blockquote>

<h2>The tensor layer</h2>
<p>I refused to build a clever generic tensor. A transformer needs 2D and 3D arrays of <code>f32</code>, and that is all. So a tensor is a flat buffer plus a shape, with strides computed on demand. Row-major, contiguous, boring on purpose.</p>
<pre><code>pub struct Tensor {
    pub data: Vec&lt;f32&gt;,
    pub rows: usize,
    pub cols: usize,
}

impl Tensor {
    pub fn matmul(&amp;self, b: &amp;Tensor) -&gt; Tensor {
        let mut out = vec![0.0; self.rows * b.cols];
        for i in 0..self.rows {
            for k in 0..self.cols {
                let a = self.data[i * self.cols + k];
                for j in 0..b.cols {
                    out[i * b.cols + j] += a * b.data[k * b.cols + j];
                }
            }
        }
        Tensor { data: out, rows: self.rows, cols: b.cols }
    }
}</code></pre>
<p>Note the loop order: <code>i, k, j</code>, not <code>i, j, k</code>. The inner loop walks contiguous memory in both <code>b</code> and <code>out</code>, so the cache stays happy. That single reordering was worth roughly a 3x speedup over the naive version before I touched anything else.</p>

<h2>The transformer block</h2>
<p>Before the math, the shape of the thing. A block is a small fixed pipeline, and every arrow below is a tensor I had to carry forward and then unwind in reverse during backprop.</p>
<figure>
<svg viewBox="0 0 660 150" width="100%" font-family="'Space Mono', monospace">
<rect x="10" y="55" width="70" height="40" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<text x="45" y="79" font-size="12" fill="#17150F" text-anchor="middle">input</text>
<rect x="115" y="45" width="110" height="60" fill="none" stroke="#17150F" stroke-width="1.5"/>
<text x="170" y="72" font-size="12" fill="#17150F" text-anchor="middle">multi-head</text>
<text x="170" y="88" font-size="12" fill="#17150F" text-anchor="middle">attention</text>
<rect x="260" y="55" width="80" height="40" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<text x="300" y="79" font-size="12" fill="#17150F" text-anchor="middle">add+norm</text>
<rect x="375" y="45" width="110" height="60" fill="none" stroke="#17150F" stroke-width="1.5"/>
<text x="430" y="72" font-size="12" fill="#17150F" text-anchor="middle">feed</text>
<text x="430" y="88" font-size="12" fill="#17150F" text-anchor="middle">forward</text>
<rect x="520" y="55" width="80" height="40" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<text x="560" y="79" font-size="12" fill="#17150F" text-anchor="middle">add+norm</text>
<rect x="625" y="55" width="30" height="40" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<text x="640" y="79" font-size="12" fill="#17150F" text-anchor="middle">out</text>
<line x1="80" y1="75" x2="113" y2="75" stroke="#17150F" stroke-width="1.5"/>
<polygon points="113,75 105,71 105,79" fill="#17150F"/>
<line x1="225" y1="75" x2="258" y2="75" stroke="#17150F" stroke-width="1.5"/>
<polygon points="258,75 250,71 250,79" fill="#17150F"/>
<line x1="340" y1="75" x2="373" y2="75" stroke="#17150F" stroke-width="1.5"/>
<polygon points="373,75 365,71 365,79" fill="#17150F"/>
<line x1="485" y1="75" x2="518" y2="75" stroke="#17150F" stroke-width="1.5"/>
<polygon points="518,75 510,71 510,79" fill="#17150F"/>
<line x1="600" y1="75" x2="623" y2="75" stroke="#17150F" stroke-width="1.5"/>
<polygon points="623,75 615,71 615,79" fill="#17150F"/>
<path d="M 45 55 L 45 25 L 300 25 L 300 53" fill="none" stroke="#56524a" stroke-width="1.5"/>
<polygon points="300,53 296,45 304,45" fill="#56524a"/>
<path d="M 300 95 L 300 125 L 560 125 L 560 97" fill="none" stroke="#56524a" stroke-width="1.5"/>
<polygon points="560,97 556,105 564,105" fill="#56524a"/>
</svg>
<figcaption>One transformer block. The grey paths are the residual connections feeding each add+norm.</figcaption>
</figure>

<h2>Scaled dot-product attention</h2>
<p>This is the heart of it. Given queries <code>Q</code>, keys <code>K</code>, and values <code>V</code>, attention computes a weighted average of the values, where the weights come from how well each query matches each key. The scaling by the square root of the head dimension keeps the dot products from exploding into a one-hot softmax.</p>
<figure>
<svg viewBox="0 0 680 120" width="100%" font-family="'Space Mono', monospace">
<rect x="10" y="40" width="55" height="40" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<text x="37" y="64" font-size="12" fill="#17150F" text-anchor="middle">Q,K</text>
<rect x="110" y="40" width="75" height="40" fill="none" stroke="#17150F" stroke-width="1.5"/>
<text x="147" y="64" font-size="12" fill="#17150F" text-anchor="middle">Q Kᵀ</text>
<rect x="230" y="40" width="75" height="40" fill="none" stroke="#17150F" stroke-width="1.5"/>
<text x="267" y="58" font-size="12" fill="#17150F" text-anchor="middle">scale</text>
<text x="267" y="73" font-size="12" fill="#56524a" text-anchor="middle">/√d</text>
<rect x="350" y="40" width="85" height="40" fill="none" stroke="#17150F" stroke-width="1.5"/>
<text x="392" y="64" font-size="12" fill="#17150F" text-anchor="middle">softmax</text>
<rect x="480" y="40" width="70" height="40" fill="none" stroke="#17150F" stroke-width="1.5"/>
<text x="515" y="64" font-size="12" fill="#17150F" text-anchor="middle">× V</text>
<rect x="595" y="40" width="70" height="40" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<text x="630" y="64" font-size="12" fill="#17150F" text-anchor="middle">out</text>
<line x1="65" y1="60" x2="108" y2="60" stroke="#17150F" stroke-width="1.5"/>
<polygon points="108,60 100,56 100,64" fill="#17150F"/>
<line x1="185" y1="60" x2="228" y2="60" stroke="#17150F" stroke-width="1.5"/>
<polygon points="228,60 220,56 220,64" fill="#17150F"/>
<line x1="305" y1="60" x2="348" y2="60" stroke="#17150F" stroke-width="1.5"/>
<polygon points="348,60 340,56 340,64" fill="#17150F"/>
<line x1="435" y1="60" x2="478" y2="60" stroke="#17150F" stroke-width="1.5"/>
<polygon points="478,60 470,56 470,64" fill="#17150F"/>
<line x1="550" y1="60" x2="593" y2="60" stroke="#17150F" stroke-width="1.5"/>
<polygon points="593,60 585,56 585,64" fill="#17150F"/>
<text x="515" y="28" font-size="12" fill="#a39d8e" text-anchor="middle">V enters here</text>
<line x1="515" y1="32" x2="515" y2="38" stroke="#a39d8e" stroke-width="1.5"/>
</svg>
<figcaption>Scaled dot-product attention dataflow, from Q and K through the softmax weights into a weighted sum over V.</figcaption>
</figure>
<p>In Rust the forward pass reads almost exactly like the diagram:</p>
<pre><code>fn attention(q: &amp;Tensor, k: &amp;Tensor, v: &amp;Tensor) -&gt; Tensor {
    let scale = 1.0 / (k.cols as f32).sqrt();
    let mut scores = q.matmul(&amp;k.transpose());
    for x in scores.data.iter_mut() {
        *x *= scale;
    }
    softmax_rows(&amp;mut scores); // numerically stable, subtract row max
    scores.matmul(v)
}</code></pre>
<p>The softmax subtracts the per-row maximum before exponentiating. Skip that and a few epochs of training will hand you a buffer full of <code>NaN</code> and no clue why. With no framework to warn you, numerical stability is your job now.</p>

<h2>The manual backward pass</h2>
<p>Here is where autograd earns its keep, and here is what you learn by doing without it. The forward pass cached three things: the attention weights, <code>Q Kᵀ</code>, and the inputs. Backprop walks them in reverse. The gradient of the output flows back through the value matmul, then through the softmax Jacobian, then splits into <code>Q</code> and <code>K</code>.</p>
<pre><code>// d_out: gradient flowing in from the next layer
fn attention_backward(d_out: &amp;Tensor, ctx: &amp;Cache) -&gt; Grads {
    let d_v = ctx.weights.transpose().matmul(d_out);
    let d_weights = d_out.matmul(&amp;ctx.v.transpose());
    let d_scores = softmax_backward(&amp;d_weights, &amp;ctx.weights);
    let d_q = d_scores.matmul(&amp;ctx.k).scale(ctx.inv_sqrt_d);
    let d_k = d_scores.transpose().matmul(&amp;ctx.q).scale(ctx.inv_sqrt_d);
    Grads { d_q, d_k, d_v }
}</code></pre>
<p>The softmax backward is the part everyone glosses over. For a single row, the gradient is <code>s * (g - dot(g, s))</code>, where <code>s</code> is the softmax output and <code>g</code> is the incoming gradient. Deriving that by hand, then watching a numerical gradient check agree to five decimal places, was the single most satisfying moment of the project. <strong>That check is non-negotiable.</strong> I perturbed each parameter by a tiny epsilon, measured the finite-difference gradient, and compared. Every layer I wrote got verified this way before I trusted it.</p>

<h2>Memory and performance vs Python</h2>
<p>The headline number first. Training a small character-level model, 4 layers, 128 dimensions, on a CPU, Rustformer ran a single training step in roughly <strong>38 ms</strong> against a comparable pure-Python-plus-NumPy implementation at around <strong>210 ms</strong>. Most of that gap is not magic. It is the absence of interpreter overhead and the cache-friendly loop order, plus the fact that I could reuse buffers instead of allocating fresh arrays every step.</p>
<p>Memory told the more interesting story. Because ownership is explicit, I could see exactly which activations had to survive until the backward pass and which could be dropped immediately. In Python those lifetimes are invisible, decided by the GC and the autograd graph. In Rust the borrow checker effectively handed me an activation-memory audit for free. I cut peak memory by about a third just by being honest about what the backward pass actually needed.</p>
<p>The tradeoff is real, though. Every shape mismatch is a compile error you fix before running, which is wonderful, but every new layer is also code you write twice, forward and backward. Python buys iteration speed with that hidden graph. Rust buys clarity and throughput with your time. For learning, the trade was overwhelmingly worth it.</p>

<h2>Lessons</h2>
<p>A few things I will carry into everything else I build.</p>
<ul>
<li><strong>Gradient checking is the only thing that matters early.</strong> A forward pass that looks right tells you nothing. The numerical check is ground truth.</li>
<li><strong>Memory layout is a hyperparameter.</strong> The loop reorder beat every micro-optimization I tried afterward. Know how your data sits in cache.</li>
<li><strong>Numerical stability is a design concern, not a bug fix.</strong> Subtract the max, clip where needed, and assume <code>f32</code> will betray you.</li>
<li><strong>Autograd is a luxury you should understand before you depend on it.</strong> Once you have hand-chained the gradients through attention, the framework stops being magic.</li>
</ul>

<h2>Conclusion</h2>
<p>Rustformer is not going to dethrone anything, and it was never meant to. It is a transformer I understand to the last gradient, written in a language that refused to let me lie to myself about memory or shapes. If you have only ever called <code>.backward()</code>, I cannot recommend this enough: pick a language with no safety net, delete the autograd, and derive the chain rule until it is yours. You will never look at a model the same way again.</p>`,
  },
  {
    slug: "hybrid-function-calling-router",
    title: "fn-gemma: A Hybrid On-Device + Cloud Router for Sub-550ms Function Calling",
    description:
      "How I built fn-gemma, a router pairing on-device FunctionGemma-270M with cloud Gemini 2.5 Flash-Lite for ~99% function-calling accuracy under 550ms latency.",
    date: "2026-04-24",
    dateLabel: "24 Apr 2026",
    readMins: 10,
    category: "ROUTING",
    tags: ["Function Calling", "On-Device", "Gemini", "Routing", "Latency"],
    html: `<p>Every function-calling agent I had built before <strong>fn-gemma</strong> made the same lazy assumption: when in doubt, call the cloud. A user types <em>turn on the kitchen lights</em>, and a 200-billion-parameter frontier model wakes up, bills me tokens, and answers 700ms later. That is absurd. The intent is trivial. The tool schema is tiny. The decision could have been made on the device in the user's hand.</p><p>So I built a router that asks a sharper question: <strong>what is the cheapest place this query can be resolved correctly?</strong> fn-gemma pairs Google's <code>FunctionGemma-270M</code> running on-device with <code>Gemini 2.5 Flash-Lite</code> in the cloud, and uses a three-tier pre-routing layer to decide between them. The result across my 30-case benchmark suite is roughly <strong>99% function-calling accuracy at under 550ms</strong> end-to-end. This is how it works.</p><h2>The cost of always calling the cloud</h2><p>Routing every query to a hosted model has three taxes, and you pay all of them on every single request.</p><ul><li><strong>Latency.</strong> A network round-trip plus cloud inference is rarely under 600ms, and the long tail is brutal. Cold regions, rate limits, and retries push p99 past two seconds.</li><li><strong>Cost.</strong> Even a cheap hosted model costs real money per million tokens. When 70% of your traffic is <em>set a timer for ten minutes</em>, you are paying frontier prices for a problem a 270M model solves perfectly.</li><li><strong>Privacy.</strong> Sending every utterance off-device is a liability. Some queries simply should not leave the phone.</li></ul><p>The fix is not a better cloud model. It is not sending most queries to the cloud at all.</p><h2>The three-tier pre-routing design</h2><p>Before any model runs, fn-gemma passes the query through a pre-routing layer. The goal is to make the routing decision itself nearly free, so the router never becomes the bottleneck it is trying to eliminate.</p><h3>Tier 1: deterministic shortcuts</h3><p>The first tier is pure pattern logic, no model at all. Cached exact-match queries, obvious single-tool commands, and keyword-anchored intents resolve here in well under a millisecond. If a query has matched a tool confidently in the recent past, I do not re-infer it.</p><h3>Tier 2: on-device classification</h3><p>If Tier 1 abstains, <code>FunctionGemma-270M</code> runs locally. Being 270M parameters, it is small enough to sit in memory and respond in tens of milliseconds. It produces both a candidate function call and a confidence signal. Most real traffic dies here, happily.</p><h3>Tier 3: escalation gate</h3><p>Tier 3 is the decision diamond. It inspects the on-device output and decides whether to trust it or escalate to Gemini. The gate watches for low confidence, malformed arguments, ambiguous multi-intent phrasing, or schemas the small model has historically struggled with.</p><figure><svg viewBox="0 0 700 300" width="100%" font-family="'Space Mono', monospace"><rect x="20" y="120" width="110" height="50" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/><text x="75" y="150" font-size="12" fill="#17150F" text-anchor="middle">Query</text><line x1="130" y1="145" x2="175" y2="145" stroke="#17150F" stroke-width="1.5"/><path d="M175 140 l10 5 l-10 5 z" fill="#17150F"/><rect x="185" y="120" width="110" height="50" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/><text x="240" y="143" font-size="12" fill="#17150F" text-anchor="middle">Tier-1</text><text x="240" y="158" font-size="12" fill="#56524a" text-anchor="middle">pre-route</text><line x1="295" y1="145" x2="335" y2="145" stroke="#17150F" stroke-width="1.5"/><path d="M335 140 l10 5 l-10 5 z" fill="#17150F"/><rect x="345" y="120" width="120" height="50" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/><text x="405" y="143" font-size="12" fill="#17150F" text-anchor="middle">FunctionGemma</text><text x="405" y="158" font-size="12" fill="#56524a" text-anchor="middle">on-device</text><polygon points="525,120 575,145 525,170 475,145" fill="none" stroke="#17150F" stroke-width="1.5"/><text x="525" y="149" font-size="12" fill="#17150F" text-anchor="middle">trust?</text><line x1="465" y1="145" x2="475" y2="145" stroke="#17150F" stroke-width="1.5"/><line x1="525" y1="170" x2="525" y2="230" stroke="#17150F" stroke-width="1.5"/><text x="535" y="200" font-size="12" fill="#a39d8e">no</text><rect x="460" y="230" width="130" height="45" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/><text x="525" y="257" font-size="12" fill="#17150F" text-anchor="middle">Gemini cloud</text><line x1="575" y1="145" x2="620" y2="145" stroke="#17150F" stroke-width="1.5"/><text x="595" y="138" font-size="12" fill="#a39d8e">yes</text><line x1="460" y1="252" x2="640" y2="252" stroke="#17150F" stroke-width="1.5"/><line x1="640" y1="252" x2="640" y2="160" stroke="#17150F" stroke-width="1.5"/><rect x="600" y="120" width="80" height="50" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/><text x="640" y="143" font-size="12" fill="#17150F" text-anchor="middle">post-</text><text x="640" y="158" font-size="12" fill="#17150F" text-anchor="middle">process</text><line x1="640" y1="170" x2="640" y2="190" stroke="#17150F" stroke-width="1.5"/><path d="M635 190 l5 10 l5 -10 z" fill="#17150F"/><text x="640" y="215" font-size="12" fill="#17150F" text-anchor="middle">result</text></svg><figcaption>Routing decision flow: a query is pre-routed, attempted on-device, and escalated to Gemini only when the trust gate rejects the local answer. Both paths converge on the post-processor.</figcaption></figure><h2>When on-device wins, and when to escalate</h2><p>The on-device path wins whenever the query is well-formed, maps to a single known tool, and supplies unambiguous arguments. That covers the overwhelming majority of real assistant traffic: timers, toggles, lookups, reminders, simple navigations. For these, escalating to the cloud buys nothing but latency and cost.</p><p>Escalation earns its keep on the hard tail: novel phrasings, deeply nested arguments, rare tools the small model has seen little of, and anything the gate flags as ambiguous. The point of the router is not to avoid the cloud out of principle. It is to spend the cloud budget only where it changes the answer.</p><pre><code>escalate_when:
  - confidence &lt; 0.82
  - args_failed_schema_validation: true
  - intent_count &gt; 1 and any_intent_unresolved: true
  - tool in low_recall_set</code></pre><h2>Multi-intent handling</h2><p>Real users do not speak in single tool calls. <em>Set a timer for ten minutes and text Sarah I'll be late</em> is two intents in one breath. A naive router either picks one and drops the other, or panics and escalates the whole thing.</p><p>fn-gemma splits multi-intent queries into independent sub-queries during pre-routing, then routes each one separately. The timer resolves on-device; the contact-resolution-plus-message intent, being riskier, can escalate on its own. Each sub-call is gated independently, so one hard intent does not drag an easy one into the cloud. The post-processor reassembles the calls into a single ordered batch.</p><h2>The post-processing pipeline</h2><p>Small models are fast but messy. <code>FunctionGemma-270M</code> occasionally emits trailing prose, slightly off-key argument names, or JSON with a stray comma. Rather than escalate on every cosmetic flaw, fn-gemma runs a deterministic cleanup pass.</p><ul><li><strong>Extraction:</strong> pull the call out of any surrounding text the model leaked.</li><li><strong>Normalization:</strong> coerce argument names and types to the tool schema, parse durations and dates into canonical form.</li><li><strong>Validation:</strong> check required arguments; only genuinely unrecoverable calls trigger escalation.</li><li><strong>Assembly:</strong> order multi-intent batches and dedupe.</li></ul><p>This pipeline is the unsung hero. A large share of what looked like on-device <em>errors</em> were really formatting noise that cleanup fixes for free, which is a big part of how the small model reaches its accuracy.</p><h2>Benchmark results</h2><p>I ran all three configurations against the same 30-case suite: single-intent commands, multi-intent queries, ambiguous phrasings, and rare tools. Latency is end-to-end p50 on a mid-range mobile device with a warm cloud endpoint.</p><table><tr><th>Configuration</th><th>Accuracy</th><th>p50 latency</th><th>Cloud calls</th></tr><tr><td>On-device only</td><td>91.4%</td><td>120ms</td><td>0%</td></tr><tr><td>Cloud only</td><td>98.7%</td><td>690ms</td><td>100%</td></tr><tr><td>Hybrid (fn-gemma)</td><td>99.0%</td><td>540ms</td><td>21%</td></tr></table><figure><svg viewBox="0 0 660 260" width="100%" font-family="'Space Mono', monospace"><line x1="60" y1="20" x2="60" y2="210" stroke="#17150F" stroke-width="1.5"/><line x1="60" y1="210" x2="620" y2="210" stroke="#17150F" stroke-width="1.5"/><rect x="110" y="178" width="60" height="32" fill="#a39d8e" stroke="#17150F" stroke-width="1.5"/><text x="140" y="170" font-size="12" fill="#17150F" text-anchor="middle">120</text><rect x="110" y="60" width="60" height="118" fill="none" stroke="#17150F" stroke-width="1.5"/><text x="140" y="230" font-size="12" fill="#56524a" text-anchor="middle">on-device</text><rect x="300" y="34" width="60" height="176" fill="#a39d8e" stroke="#17150F" stroke-width="1.5"/><text x="330" y="26" font-size="12" fill="#17150F" text-anchor="middle">690</text><text x="330" y="230" font-size="12" fill="#56524a" text-anchor="middle">cloud</text><rect x="490" y="72" width="60" height="138" fill="#56524a" stroke="#17150F" stroke-width="1.5"/><text x="520" y="64" font-size="12" fill="#17150F" text-anchor="middle">540</text><text x="520" y="230" font-size="12" fill="#56524a" text-anchor="middle">hybrid</text><text x="30" y="115" font-size="12" fill="#17150F" transform="rotate(-90 30 115)">latency ms</text></svg><figcaption>End-to-end p50 latency by configuration. The hybrid router lands near the on-device accuracy floor while paying the cloud tax on only one in five queries.</figcaption></figure><p>The number I care most about is the last column. Hybrid matches cloud-only accuracy while sending only 21% of queries to the cloud. Four out of five requests never leave the device, and the ones that do are exactly the ones that needed to.</p><h2>Tradeoffs and lessons</h2><p>This design is not free. The escalation gate is the whole ballgame: tune it too conservatively and you escalate everything, erasing the latency win; too aggressively and the small model's mistakes slip through. Calibrating that confidence threshold against real traffic took far more iteration than building either model path.</p><p>Two lessons stuck with me. First, <strong>cleanup beats escalation.</strong> Deterministic post-processing recovered more accuracy per engineering hour than any model swap. Second, <strong>the router is a product decision, not just an optimization.</strong> Deciding what stays on-device is also deciding what stays private, and that framing changed which queries I was willing to escalate at all.</p><h2>Conclusion</h2><p>fn-gemma is a bet that most function-calling traffic is mundane, and that treating it as mundane unlocks a tier of speed, cost, and privacy you cannot reach by upgrading the cloud model. Pair a tiny on-device model with a sharp escalation gate and a disciplined cleanup pass, and you get frontier-grade accuracy at on-device speeds for the queries that matter.</p><p>The full implementation, benchmark suite, and routing logic are open source. <a href="https://github.com/Vatsa10/fn-gemma">github.com/Vatsa10/fn-gemma</a>.</p>`,
  },
  {
    slug: "faiss-hnsw-multilingual-dedup",
    title: "Vector Search at Scale: FAISS HNSW for Multilingual Dedup & Retrieval",
    description:
      "How I used FAISS HNSW for fast approximate vector search to deduplicate multilingual content at scale, tuning M, ef params, and cosine thresholds for high recall.",
    date: "2026-05-25",
    dateLabel: "25 May 2026",
    readMins: 11,
    category: "RETRIEVAL",
    tags: ["FAISS", "HNSW", "Vector Search", "Embeddings", "Dedup"],
    html: `<p>When I started building a content-intelligence pipeline, the assumption was simple: ingest articles, embed them, and find duplicates. Then the corpus crossed eight million documents across eleven languages, and my naive approach quietly fell apart. The same news story would arrive in English, Hindi, and Spanish within minutes, and I needed to recognize all three as one event. The bottleneck was not embedding quality. It was search. This is the story of how I made vector search fast, multilingual, and accurate enough to trust in production.</p>

<h2>Why exact search dies at scale</h2>
<p>The textbook answer to similarity search is brute force: compute the distance from your query vector to every vector in the index, then take the top <code>k</code>. With a flat index this is exact and trivially correct. It is also a quadratic trap.</p>
<p>My embeddings were 768-dimensional. A single query against eight million vectors means eight million dot products of length 768. That is roughly six billion floating-point multiply-adds per query. On one CPU core that lands around 200 to 400 milliseconds. Fine for a demo. But deduplication is not one query, it is one query <em>per ingested document</em>. At a few hundred documents per second, flat search would need dozens of cores doing nothing but distance math, and the cost would scale linearly with corpus size forever. I needed sublinear search, and that meant accepting approximation.</p>

<h2>What HNSW actually is</h2>
<p>Hierarchical Navigable Small World graphs, or HNSW, are the approach that finally worked. The idea borrows from skip lists. Instead of a flat list of vectors, you build a layered graph. Each node is a vector. Edges connect a node to its near neighbors. The trick is the hierarchy: the bottom layer contains every node and is densely connected, while each layer above it is an increasingly sparse sample of nodes, acting like an express lane.</p>
<p>A node's maximum layer is chosen randomly with an exponentially decaying probability, so most nodes live only at the bottom and a rare few reach the top. Searching becomes a descent: you start at a single entry point in the top layer, greedily hop toward the query, and when you can get no closer at that layer you drop down one level and repeat. By the time you reach the bottom layer you are already in the right neighborhood, so the final fine-grained search is cheap.</p>

<figure>
<svg viewBox="0 0 700 360" width="100%" role="img" aria-label="HNSW hierarchical layered graph with a greedy search path descending three layers toward a query">
<text x="20" y="40" font-family="'Space Mono', monospace" font-size="12" fill="#17150F">Layer 2 (sparse)</text>
<line x1="180" y1="40" x2="520" y2="40" stroke="#a39d8e" stroke-width="1.5"/>
<circle cx="180" cy="40" r="12" fill="#17150F" stroke="#17150F" stroke-width="1.5"/>
<circle cx="520" cy="40" r="12" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<text x="150" y="30" font-family="'Space Mono', monospace" font-size="12" fill="#17150F">entry</text>
<text x="20" y="160" font-family="'Space Mono', monospace" font-size="12" fill="#17150F">Layer 1</text>
<line x1="180" y1="160" x2="330" y2="160" stroke="#a39d8e" stroke-width="1.5"/>
<line x1="330" y1="160" x2="470" y2="160" stroke="#a39d8e" stroke-width="1.5"/>
<line x1="470" y1="160" x2="600" y2="160" stroke="#a39d8e" stroke-width="1.5"/>
<circle cx="180" cy="160" r="12" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<circle cx="330" cy="160" r="12" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<circle cx="470" cy="160" r="12" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<circle cx="600" cy="160" r="12" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<text x="20" y="300" font-family="'Space Mono', monospace" font-size="12" fill="#17150F">Layer 0 (dense)</text>
<line x1="130" y1="300" x2="250" y2="300" stroke="#a39d8e" stroke-width="1.5"/>
<line x1="250" y1="300" x2="370" y2="300" stroke="#a39d8e" stroke-width="1.5"/>
<line x1="370" y1="300" x2="490" y2="300" stroke="#a39d8e" stroke-width="1.5"/>
<line x1="490" y1="300" x2="610" y2="300" stroke="#a39d8e" stroke-width="1.5"/>
<line x1="250" y1="300" x2="370" y2="260" stroke="#a39d8e" stroke-width="1.5"/>
<circle cx="130" cy="300" r="12" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<circle cx="250" cy="300" r="12" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<circle cx="370" cy="300" r="12" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<circle cx="490" cy="300" r="12" fill="#17150F" stroke="#17150F" stroke-width="1.5"/>
<circle cx="610" cy="300" r="12" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<circle cx="370" cy="260" r="12" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<path d="M180 52 L300 148" stroke="#17150F" stroke-width="2.5"/>
<path d="M330 172 L470 288" stroke="#17150F" stroke-width="2.5"/>
<path d="M180 160 L330 160" stroke="#17150F" stroke-width="2.5"/>
<path d="M490 312 L540 340" stroke="#17150F" stroke-width="2.5"/>
<polygon points="540,330 552,348 528,348" fill="#17150F"/>
<text x="556" y="345" font-family="'Space Mono', monospace" font-size="12" fill="#17150F">query</text>
</svg>
<figcaption>Greedy descent through an HNSW graph: start at the sparse top entry point, hop toward the query at each layer, drop down, and finish in the dense bottom layer.</figcaption>
</figure>

<h2>The greedy search, concretely</h2>
<p>At each layer the algorithm keeps a candidate set and a dynamic list of the best results found so far. It expands the closest unvisited candidate, looks at that node's neighbors, and pushes any that improve the result list. The search at a layer terminates when the nearest remaining candidate is farther than the worst result already kept. The size of that result list during search is governed by <code>efSearch</code>. The whole thing is a beam search over a graph, and its expected complexity is logarithmic in the number of nodes rather than linear.</p>

<h2>M, efConstruction, and efSearch</h2>
<p>Three parameters control the recall and latency tradeoff, and getting them right was most of the work.</p>
<ul>
<li><strong>M</strong> is the number of bidirectional edges each node gets at the upper layers (the bottom layer gets <code>2*M</code>). Higher <code>M</code> means a richer graph, better recall, and more memory. I found <code>M=32</code> a sweet spot for 768-dim embeddings; <code>M=16</code> saved memory but cost recall on hard multilingual pairs.</li>
<li><strong>efConstruction</strong> controls how thoroughly neighbors are searched while inserting nodes. It is a build-time cost only. I used <code>efConstruction=200</code>. Pushing it to 400 barely moved recall but doubled build time.</li>
<li><strong>efSearch</strong> is the query-time beam width. This is the dial you actually tune in production: larger means higher recall and higher latency. It does not change the index, so you can adjust it per query class without rebuilding.</li>
</ul>
<p>The mental model: <code>M</code> and <code>efConstruction</code> determine the ceiling on quality your graph can offer; <code>efSearch</code> decides how much of that ceiling you pay for on each query.</p>

<h2>Building the index in FAISS</h2>
<p>FAISS makes HNSW a one-liner to construct. The important detail for deduplication is the metric. I wanted cosine similarity, so I L2-normalize every vector and use inner product, which on unit vectors is exactly cosine.</p>
<pre><code>import faiss
import numpy as np

d = 768
M = 32
index = faiss.IndexHNSWFlat(d, M, faiss.METRIC_INNER_PRODUCT)
index.hnsw.efConstruction = 200
index.hnsw.efSearch = 128

# vectors must be L2-normalized so inner product == cosine
faiss.normalize_L2(embeddings)
index.add(embeddings)

faiss.normalize_L2(query)
scores, ids = index.search(query, k=10)
# scores are cosine similarities in [-1, 1]
</code></pre>
<p>That is the entire core. Everything else is plumbing around it.</p>

<h2>Multilingual embeddings and cosine-threshold dedup</h2>
<p>HNSW only finds neighbors that are actually near in vector space. For cross-lingual dedup to work, the same story in different languages must land near each other. That is an embedding problem, not a search problem. I used a multilingual sentence encoder trained with a contrastive objective on parallel and back-translated pairs, so that a sentence and its translation are pulled together in the shared space. Alignment is not free: idiomatic translations and culturally rephrased headlines drift apart, and I measured a real gap between same-language and cross-language similarity for true duplicates.</p>
<p>That gap is exactly why a single global cosine threshold is dangerous. After embedding I run each new document through the index, take the top neighbors, and apply a threshold to decide keep or drop. But I learned to use two thresholds: a strict one (around 0.92) for same-language pairs and a looser one (around 0.86) for cross-language pairs, with the language pair detected up front. A near-duplicate above threshold is dropped or merged into the existing cluster; everything else is kept and added to the index.</p>

<figure>
<svg viewBox="0 0 700 200" width="100%" role="img" aria-label="Dedup pipeline: text to embed to HNSW search to cosine threshold to keep or drop">
<rect x="10" y="70" width="110" height="56" rx="4" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<text x="40" y="103" font-family="'Space Mono', monospace" font-size="12" fill="#17150F">text</text>
<rect x="150" y="70" width="110" height="56" rx="4" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<text x="172" y="103" font-family="'Space Mono', monospace" font-size="12" fill="#17150F">embed</text>
<rect x="290" y="70" width="120" height="56" rx="4" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<text x="308" y="96" font-family="'Space Mono', monospace" font-size="12" fill="#17150F">HNSW</text>
<text x="308" y="112" font-family="'Space Mono', monospace" font-size="12" fill="#17150F">search</text>
<rect x="440" y="70" width="120" height="56" rx="4" fill="#17150F" stroke="#17150F" stroke-width="1.5"/>
<text x="452" y="96" font-family="'Space Mono', monospace" font-size="12" fill="#F3F0E9">cosine</text>
<text x="452" y="112" font-family="'Space Mono', monospace" font-size="12" fill="#F3F0E9">threshold</text>
<rect x="590" y="20" width="100" height="48" rx="4" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<text x="612" y="48" font-family="'Space Mono', monospace" font-size="12" fill="#17150F">keep</text>
<rect x="590" y="128" width="100" height="48" rx="4" fill="#F3F0E9" stroke="#17150F" stroke-width="1.5"/>
<text x="612" y="156" font-family="'Space Mono', monospace" font-size="12" fill="#17150F">drop</text>
<line x1="120" y1="98" x2="150" y2="98" stroke="#17150F" stroke-width="1.5"/>
<polygon points="150,98 140,93 140,103" fill="#17150F"/>
<line x1="260" y1="98" x2="290" y2="98" stroke="#17150F" stroke-width="1.5"/>
<polygon points="290,98 280,93 280,103" fill="#17150F"/>
<line x1="410" y1="98" x2="440" y2="98" stroke="#17150F" stroke-width="1.5"/>
<polygon points="440,98 430,93 430,103" fill="#17150F"/>
<path d="M560 90 L590 50" stroke="#17150F" stroke-width="2.5"/>
<polygon points="590,50 578,52 584,61" fill="#17150F"/>
<path d="M560 106 L590 146" stroke="#56524a" stroke-width="1.5"/>
<polygon points="590,146 584,135 578,144" fill="#56524a"/>
</svg>
<figcaption>The dedup pipeline: text is embedded, queried against the HNSW index, scored, and either kept (and indexed) or dropped as a near-duplicate.</figcaption>
</figure>

<h2>Results</h2>
<p>On an eight-million-vector index with <code>M=32</code> and <code>efSearch=128</code>, recall@10 measured against a flat exact baseline held at roughly 0.97. Median query latency dropped from about 280 ms (flat) to under 2 ms (HNSW) on a single core, a hundred-fold improvement that made real-time dedup feasible. Across a labeled evaluation set the pipeline removed about 31 percent of incoming documents as near-duplicates, with cross-language pairs accounting for nearly a third of those catches. False merges stayed under 1 percent after the two-threshold change.</p>
<blockquote>The single biggest accuracy win was not a better index. It was admitting that English-to-English and English-to-Hindi duplicates do not live at the same cosine distance.</blockquote>

<h2>Pitfalls I hit</h2>
<ul>
<li><strong>Forgetting to normalize.</strong> Inner product on un-normalized vectors is not cosine. One missed <code>normalize_L2</code> call silently wrecked thresholds.</li>
<li><strong>Deletes.</strong> HNSW does not support true deletion well. I used tombstoning and periodic full rebuilds rather than removing nodes in place.</li>
<li><strong>Memory.</strong> HNSW keeps the full graph and all vectors in RAM. At <code>M=32</code> the graph overhead alone was significant; I eventually paired HNSW with product quantization for the largest shards.</li>
<li><strong>One global threshold.</strong> Covered above, but worth repeating because it caused the most subtle bugs.</li>
</ul>

<h2>Lessons</h2>
<p>Approximate search is not a compromise you apologize for; at this scale it is the only thing that works, and 97 percent recall at a hundredth of the latency is an obviously good trade. Tune <code>efSearch</code> in production and leave <code>M</code> and <code>efConstruction</code> fixed at build time. Treat the embedding model and the threshold as a single coupled system, because the geometry your encoder produces dictates every distance decision downstream. And measure recall against an exact baseline on real data, not on synthetic vectors, because the hard cases are always the cross-lingual ones.</p>

<h2>Conclusion</h2>
<p>FAISS HNSW turned an intractable quadratic problem into a sub-millisecond graph walk, and multilingual embeddings plus language-aware cosine thresholds turned that fast search into trustworthy deduplication. The pipeline now keeps a multilingual corpus clean in real time, and the architecture has held up as the corpus has grown. If I were starting again, I would spend less time chasing a perfect threshold and more time on the embedding alignment that makes the threshold meaningful in the first place.</p>`,
  },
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

export const POSTS: Post[] = [...RAW_POSTS].sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
