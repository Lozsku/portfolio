/*
  All the words on the site live in this file.
  Edit the text below, save, and refresh the page. No build step.
  See README.md for what each field does.
*/
window.SITE = {
  name: "Harsha Vardhan Somisetty",
  shortName: "Harsha",
  role: "Senior Software Engineer",
  location: "Bengaluru, India",
  email: "harsha.somisetty01@gmail.com",
  links: {
    github: "https://github.com/Lozsku",
    linkedin: "https://www.linkedin.com/in/harsha-vardhan-somisetty",
  },

  hero: {
    kicker: "Senior Software Engineer · Bengaluru · IIT Delhi",
    // The hero line is "typed" one token at a time. Split it where you want each token to appear.
    tokens: ["I ", "build ", "language ", "models, ", "voice ", "agents ", "and ", "trading ", "systems, ", "and ", "I ", "measure ", "everything ", "they ", "do."],
    // Tokens shaded amber ("unsure") or coral ("a long shot"), like the Tiny Storyteller demo.
    unsure: ["language ", "trading "],
    longShot: ["measure "],
    intro:
      "I train language models from the tokenizer up, ship voice agents that act on real systems, and run a 29-strategy trading platform in production. Every result on this page has a number behind it.",
    stats: [
      { value: "31M", label: "parameter language model, trained from scratch" },
      { value: "29", label: "live trading strategies, backtested on their own code" },
      { value: "26/27", label: "voice tests passed in five languages under plant noise" },
      { value: "AIR 49", label: "JEE Main 2020, among 1.1 million candidates" },
    ],
  },

  about: [
    "I'm a Senior Software Engineer in Bengaluru with a B.Tech in Computer Science from IIT Delhi. I design and run production monitoring systems for large enterprises, and I build AI and trading systems end to end.",
    "My machine learning work covers the whole stack: tokenizers, training loops, scaling studies, inference engines and evaluation. On top of that I build agents that take real actions, such as filing a maintenance work order from a spoken Telugu request, along with the infrastructure that keeps them reliable.",
    "I work from evidence. Every experiment starts with a written prediction and ends with a measurement against a fixed baseline. Every decision that carries risk, whether money, safety or eligibility, runs through tested, deterministic code with a clear audit trail.",
    "Before industry I did research at Samsung R&D on deep learning for sound source localization. I was a KVPY scholar and ranked 49th in India in JEE Main.",
  ],
  aboutFacts: [
    { label: "Education", value: "B.Tech, Computer Science and Engineering", sub: "IIT Delhi, 2020 to 2024", logo: "assets/img/iitd-logo.svg", logoAlt: "IIT Delhi logo" },
    { label: "Role", value: "Senior Software Engineer" },
    { label: "Research", value: "Samsung R&D, Bangalore" },
    { label: "Based in", value: "Bengaluru, India" },
  ],

  /*
    Projects. Fields:
      id          short name used in the link (#/project/<id>)
      title, tagline, year, kind ("Personal", "Hackathon", "Coursework", "Research")
      featured    true = shown large at the top (in the order they appear here)
      filters     which filter buttons show it: "ai", "ml", "systems", "opensource", "tools", "coursework"
      stack       list of technologies
      summary     1 to 2 sentences for the card
      highlights  big numbers for the detail view
      cover       { type: "image" | "video" | "none", src, poster, alt, contain, position }
      intro       optional extra slide shown first in the detail view
      gallery     images for the detail view: { src, alt, caption }
      body        paragraphs for the detail view
      points      bullet list for the detail view
      links       [{ label, url }]
      private     true = the repository is private (shows a "Private repo" badge)
  */
  projects: [
    {
      id: "local-llm",
      title: "A language model from scratch, on a MacBook Air",
      tagline: "MLX vs PyTorch, 1.3M to 31M parameters, one change at a time",
      year: "2026",
      kind: "Personal",
      featured: true,
      filters: ["ml", "ai"],
      stack: ["Python", "MLX", "PyTorch", "BPE tokenizer", "Server-Sent Events", "Manim"],
      summary:
        "A Llama-style language model built end to end: tokenizer, data pipeline, training loop, inference engine and evaluation. More than 100 experiments, each with a prediction committed to git before it ran.",
      highlights: [
        { value: "1.26 → 0.58", label: "bits per byte, first model to final model" },
        { value: "1.7×", label: "faster training after porting PyTorch to MLX" },
        { value: "28%", label: "fewer parameters: the Llama-style block beat GPT-2" },
        { value: "2.6×", label: "faster generation with a KV cache at 512 tokens" },
      ],
      cover: { type: "image", src: "assets/img/covers/local-llm.svg", alt: "Cover: a story written by the 31M model with unsure words shaded, and the scaling curve from 1.3M to 31M parameters" },
      intro: { type: "video", src: "assets/video/local-llm-hero.mp4", poster: "assets/img/local-llm/hero-poster.webp", alt: "Animation of the model predicting the next token", caption: "The model predicting one token at a time. Animated with Manim." },
      gallery: [
        { src: "assets/img/local-llm/storyteller.webp", alt: "Tiny Storyteller web page with words shaded by model confidence", caption: "Tiny Storyteller: the 31M model writes a story word by word. Amber words were uncertain, coral words were long shots." },
        { src: "assets/img/local-llm/scaling.webp", alt: "Chart: bits per byte falls from 0.699 at 1.3M parameters to 0.581 at 31M", caption: "Scaling from 1.3M to 31M parameters on identical data. Each step up in size wins, by a smaller margin each time." },
        { src: "assets/img/local-llm/training-recipe.webp", alt: "Chart of every training experiment against the baseline", caption: "The training recipe (learning rate, WSD schedule, Muon) took the score from 0.800 to 0.721, the largest gain of the project." },
        { src: "assets/img/local-llm/architecture-ablation.webp", alt: "Chart of each architecture change against the GPT-2 baseline", caption: "GPT-2 to Llama, one component at a time. RoPE, QK-norm and SwiGLU each contributed about 1%." },
        { src: "assets/img/local-llm/torch-vs-mlx.webp", alt: "Chart comparing PyTorch and MLX training curves", caption: "Identical results in PyTorch and Apple's MLX, with MLX training 1.7× faster." },
        { src: "assets/img/local-llm/inference.webp", alt: "Chart of inference experiments", caption: "Inference experiments: KV cache, sampling methods, 4-bit quantization and speculative decoding." },
        { src: "assets/img/local-llm/pipeline.webp", alt: "Pipeline diagram: data, tokenizer, pipeline, model, training, inference, evaluation", caption: "Eleven checkpoints, from raw data to a shipped story server." },
      ],
      body: [
        "This project measures the modern language-model recipe directly. I built a GPT from scratch on a 16 GB laptop, changed one thing per experiment, and scored every run in bits per byte on the full TinyStories validation set, so tokenizers of different sizes compare fairly.",
        "Before each experiment I committed a written prediction to git. That record keeps the conclusions clean, and it exposed where intuition fails: about half the predictions held, and the misses shared a pattern.",
        "The debugging was as instructive as the results. I traced grader noise to a randomly sampled validation set and fixed it by scoring every run on the same text. I showed the data loader was 1.5% of a step, contradicting the profiler. When Muon ranked last among optimizers, I read the library source, found weight decay applied before orthogonalization, and corrected it; Muon then delivered the largest single gain of the project.",
      ],
      points: [
        "Byte-pair tokenizer written from scratch. With caching, the Python encoder outran a Rust tokenizer on a single stream (16 vs 4.9 MB/s) on TinyStories.",
        "Iso-compute scaling sweeps from 1.3M to 31M parameters; the compute-optimal point sits near 8.5 tokens per parameter.",
        "Inference engine with a KV cache, min-p sampling, 4-bit quantization (1.8× faster for +0.003 bits per byte) and speculative decoding with identical output.",
        "Evaluation with a blinded LLM judge (4.2 of 10 at 1.3M up to 5.5 at 31M), knowledge probes, and n-gram checks confirming zero copied training text.",
        "Shipped as a local story server, a paper-style write-up and a blog post.",
      ],
      links: [
        { label: "GitHub", url: "https://github.com/Lozsku/local-llm" },
        { label: "Blog post", url: "https://github.com/Lozsku/local-llm/blob/main/docs/blog.md" },
      ],
    },
    {
      id: "llm-serve",
      title: "An LLM inference server from scratch",
      tagline: "Half of vLLM's speed under load, in about 650 lines of Python",
      year: "2026",
      kind: "Personal",
      featured: true,
      filters: ["ai", "ml", "systems"],
      stack: ["Python", "PyTorch", "FastAPI", "Kubernetes", "Prometheus", "Grafana", "Docker", "Helm", "Server-Sent Events"],
      summary:
        "A small vLLM built one idea at a time: streaming, continuous batching, a memory budget and a prefix cache behind an OpenAI-style API. Then raced against vLLM on the same GPU, with every prediction written before the run.",
      highlights: [
        { value: "48%", label: "of vLLM's speed with 192 requests at once and the same memory" },
        { value: "1.8×", label: "tokens per second from continuous batching alone" },
        { value: "0.24 → 0.06 s", label: "median time to first words with a prefix cache" },
        { value: "32 s", label: "slowest recovery after a crash, a freeze or a flood" },
      ],
      cover: { type: "image", src: "assets/img/covers/llm-serve.svg", alt: "Cover: eight seats filled by continuous batching, and tokens per second for llm-serve (302) against vLLM (628)" },
      intro: { type: "video", src: "assets/video/llm-serve-race.mp4", poster: "assets/img/llm-serve/race-poster.webp", alt: "Animation of 192 requests being answered by llm-serve and by vLLM side by side", caption: "192 requests at the same moment, llm-serve against vLLM on a Tesla T4. Drawn from the real results at 3x speed." },
      gallery: [
        { src: "assets/img/llm-serve/speed.webp", alt: "Chart: tokens per second for llm-serve and three vLLM settings in three tests", caption: "Tokens per second on the same GPU. With nothing compiled, vLLM is slower than llm-serve for a single request." },
        { src: "assets/img/llm-serve/why.webp", alt: "Chart splitting the gap to vLLM into requests at once and time per token", caption: "The 2.1x gap splits into two equal halves: vLLM fits 1.44x more requests, and each token takes 1.44x less time." },
        { src: "assets/img/llm-serve/batching.webp", alt: "Timeline of 64 requests with static and continuous batching", caption: "The same 64 requests with static and continuous batching. One scheduling rule changes, and throughput goes from 106 to 191 tokens per second." },
        { src: "assets/img/llm-serve/flood.webp", alt: "Chart of waiting time during a flood, with and without a limit on the line", caption: "Too many requests at once. A limit on the line more than doubles the people served within two seconds." },
        { src: "assets/img/llm-serve/prefix.webp", alt: "Chart of the prefix cache and chunked prompt reading, each on its own", caption: "Prefix cache and chunked prompt reading, measured separately and then together." },
        { src: "assets/img/llm-serve/dashboard.webp", alt: "Grafana dashboard during four planned failures", caption: "The Grafana dashboard while the service is killed, frozen, flooded and given a broken version." },
      ],
      body: [
        "I wanted to know which ideas make tools like vLLM fast, and what each one is worth. So I wrote Qwen3-0.6B in plain PyTorch, started with a server that handles one request at a time, and added one idea per checkpoint.",
        "Each checkpoint follows the same loop: ask a question, build it, check that the answers are still correct, commit a prediction, run the test, and write down what happened. On the CPU in full precision, batched answers match the answers each request gets alone.",
        "The last test ran llm-serve and vLLM on the same Kaggle Tesla T4. With the same memory for conversations and 192 requests at once, llm-serve reaches 302 tokens per second against 628. My predictions for vLLM under load were three to five times too high, and the journal says so.",
      ],
      points: [
        "Continuous batching: 106 to 191 tokens per second at 4 requests per second, and the median answer drops from 12.6 to 4.5 seconds.",
        "Load shedding: in a flood of 192 requests, 84 get their first words within two seconds instead of 36, for almost the same throughput.",
        "Prefix cache: 96% of prompt tokens copied instead of read again when chatbots share their instructions.",
        "Chunked prompt reading backfired at 128 tokens. A control workload exposed it, and 512 became the default.",
        "Runs in Kubernetes with Prometheus and Grafana. A health check that asks whether work is moving catches a frozen model that still answers the network.",
      ],
      links: [
        { label: "GitHub", url: "https://github.com/Lozsku/llm-serve" },
        { label: "Paper", url: "https://github.com/Lozsku/llm-serve/blob/main/paper/main.pdf" },
        { label: "Blog post", url: "https://github.com/Lozsku/llm-serve/blob/main/docs/blog.md" },
      ],
    },
    {
      id: "raft-kv",
      title: "A replicated database, built inside a simulator",
      tagline: "Raft in Go, tested by thousands of repeatable disasters, then raced against etcd",
      year: "2026",
      kind: "Personal",
      featured: true,
      filters: ["systems"],
      stack: ["Go", "Raft", "Deterministic simulation", "Linearizability", "TCP", "etcd", "LaTeX"],
      summary:
        "A key-value store on several servers that keeps its data when some of them crash. Its whole world, including clock, network, disk and crashes, comes from one number, so every failure can be replayed exactly. Then I planted 238 bugs to test the tests.",
      highlights: [
        { value: "192 of 238", label: "planted bugs caught; the other 46 seem to do no harm" },
        { value: "40,000×", label: "faster than real time, and every failure repeatable from its seed" },
        { value: "1,994 vs 2,224", label: "durable writes per second against etcd, limited by one shared drive" },
        { value: "1.35 s", label: "without service after the leader is killed, the same as etcd" },
      ],
      cover: { type: "image", src: "assets/img/covers/raft-kv.svg", alt: "Cover: five servers and their logs while the network is split, and 238 planted bugs of which 192 were caught" },
      intro: { type: "video", src: "assets/video/raft-kv-tour.mp4", poster: "assets/img/raft-kv/tour-poster.webp", alt: "Tour of raft-kv: a network split, a thousand simulated power cuts, a planted bug, old reads and the race against etcd", caption: "The project in 100 seconds. The clips are drawn from real runs of the simulator and the servers." },
      gallery: [
        { src: "assets/img/raft-kv/bugs.webp", alt: "Chart of planted bugs caught by three versions of the simulator", caption: "How good is the simulator? 150 of 238 planted bugs with identical worlds, 175 with varied ones, 192 with aimed disasters, speed limits and two new tests." },
        { src: "assets/img/raft-kv/race.webp", alt: "Charts of writes, reads and downtime for raft-kv and etcd", caption: "Three servers each on one laptop. Durable writes are a tie because both fill the same drive." },
        { src: "assets/img/raft-kv/reads.webp", alt: "Charts of read cost and stale reads for three ways to serve a read", caption: "Three ways to read. The lease is the fastest, and the only one that can give old answers when clocks are badly wrong." },
        { src: "assets/img/raft-kv/saves.webp", alt: "Charts of restart time with snapshots and commands per second with shared saves", caption: "Snapshots keep a restart at 5 ms. Sharing each trip to the disk gives 14 times as many commands with 64 clients." },
        { src: "assets/img/raft-kv/timeouts.webp", alt: "Chart of time without a leader for different timeouts", caption: "Time without a leader after a crash, in the simulator. Almost all of it is waiting to be sure." },
        { src: "assets/img/raft-kv/demo.webp", alt: "Terminal output of the demo: leaders are killed and no confirmed write is lost", caption: "The 15-second demo: five kills, and every confirmed number is read back." },
      ],
      body: [
        "Replicated databases fail in rare moments, such as a power cut between a vote and the next message. So I built the simulator first and the database inside it. The Raft code never touches a clock, a socket or a file, which is why the same code runs in the simulator and in real servers.",
        "A simulator that finds nothing may just be blind. I planted 238 one-line bugs in my own code and counted. With identical settings it caught 63%, with varied worlds 74%, and the bugs that escaped showed what was missing. The final 81% leaves 46 that, from reading the code, change nothing that matters.",
        "Then three real servers raced etcd on one laptop. Writes were a tie, but counting the saves showed why: both had filled the same drive. After a kill my servers were sometimes slower than they should have been, because a request for a vote vanished in a dead connection. The simulator could not have found that, since its network has messages but no connections.",
      ],
      points: [
        "Raft from the paper: elections, replication, snapshots, shared saves, and sessions so that a repeated request is carried out once.",
        "Its own linearizability checker, which agreed with Porcupine on 100,000 random histories.",
        "Before the first planted bug, varied worlds found a real one: two servers that argued forever.",
        "Real servers are killed, frozen and cut off from each other while every answer is checked, up to 117,428 requests in one run.",
        "Without waiting for the drive it writes about twice as fast as etcd, because it does much less. It is not a replacement for etcd.",
      ],
      links: [
        { label: "GitHub", url: "https://github.com/Lozsku/raft-kv" },
        { label: "Paper", url: "https://github.com/Lozsku/raft-kv/blob/main/paper/main.pdf" },
        { label: "Blog post", url: "https://github.com/Lozsku/raft-kv/blob/main/docs/blog.md" },
      ],
    },
    {
      id: "faultline",
      title: "An incident investigator that is graded",
      tagline: "Breaks a small shop on purpose, finds the cause, and counts how often it is right",
      year: "2026",
      kind: "Personal",
      featured: true,
      filters: ["ai", "systems"],
      stack: ["Python", "FastAPI", "PostgreSQL", "OpenTelemetry", "Grafana", "Docker", "Gemini", "Tool calling", "pytest"],
      summary:
        "When a website breaks, somebody has to find out why. Faultline notices the damage, asks plain rules first and an AI agent only when they are unsure, and shows a likely cause with its evidence. I measured it on 55 test incidents.",
      highlights: [
        { value: "76%", label: "of 25 fresh incidents explained correctly, against 72% for the AI alone and 56% for the rules" },
        { value: "64%", label: "fewer AI investigations than asking the AI every time" },
        { value: "4 to 17 s", label: "to notice that customers are hurt" },
        { value: "87% → 80%", label: "the AI's score once its reasons were checked, not only its labels" },
      ],
      cover: { type: "image", src: "assets/img/covers/faultline.svg", alt: "Cover: a diagnosis of a failing shop with its evidence, and correct answers out of 25 for rules (14), AI (18) and rules first (19)" },
      intro: { type: "video", src: "assets/video/faultline-demo.mp4", poster: "assets/img/faultline/demo-poster.webp", alt: "Screen recording of Faultline noticing two incidents and naming their causes", caption: "Two real incidents. The rules recognise a bad release after 27 seconds. A read-only database is new to them, so the AI investigates and answers after 33." },
      gallery: [
        { src: "assets/img/faultline/live-ai.webp", alt: "Dashboard showing the AI's diagnosis of a read-only database with the evidence it cites", caption: "The AI's answer with the evidence it cites. The page warns that its stated confidence means little." },
        { src: "assets/img/faultline/live-rules.webp", alt: "Dashboard showing the rules' diagnosis of a bad release with the code change", caption: "The rules' answer to a bad release: the crash, and the code change that came just before it." },
        { src: "assets/img/faultline/together.webp", alt: "Grid of right and wrong answers for rules, AI and both together on 25 incidents", caption: "25 fresh incidents, including five kinds of fault that neither side had seen. A yellow frame marks where the AI was asked." },
        { src: "assets/img/faultline/proof.webp", alt: "Chart of the first comparison between rules and AI on 30 incidents", caption: "The first comparison, on 30 incidents. The AI's lead disappears once its reasons are checked." },
        { src: "assets/img/faultline/fingerprints.webp", alt: "Chart of how three faults change speed and errors on each page", caption: "Each fault leaves a different trace in speed and errors." },
      ],
      body: [
        "Many tools promise that AI will find the cause of an outage. I wanted to know how often that is true, and whether it beats a short program of if-then rules. So I built a small shop with a million past orders, 14 ways to break it, and two investigators that read exactly the same evidence.",
        "By label alone the AI beat the rules, 87% to 80%. Then its explanations were checked too, and the lead was gone. Five times it had said bad data without noticing that every price was 100,000 times too high. The rules had one advantage: when they were unsure, they said so. The AI was almost always sure, right or wrong.",
        "That led to the final design: rules first, AI only when they are unsure. It kept the AI's accuracy on fresh incidents for about a third of the AI work. The samples are small and I made the faults myself. The explanations were judged by an AI assistant, and all 85 answers are published so anyone can check them.",
      ],
      points: [
        "The agent has six read-only tools and must cite numbered evidence. An answer that cites a line it never saw is sent back.",
        "Citations did not prevent mistakes: all 19 wrong answers cited real lines.",
        "When the rules were less than 50% sure they were right 0 of 15 times, and above that 38 of 40.",
        "A harmless release placed just before an unrelated fault fooled both of them, three times out of three.",
        "Predictions were committed before each comparison. The one for the final design, 19 of 25, was exact.",
      ],
      links: [
        { label: "GitHub", url: "https://github.com/Lozsku/faultline" },
        { label: "Paper", url: "https://github.com/Lozsku/faultline/blob/main/paper/main.pdf" },
        { label: "Journal", url: "https://github.com/Lozsku/faultline/blob/main/JOURNAL.md" },
      ],
    },
    {
      id: "trading",
      title: "Algorithmic trading platform",
      tagline: "29 live strategies on Indian markets, running six days a week on a 1 GB server",
      year: "2026",
      kind: "Personal",
      featured: true,
      private: true,
      filters: ["systems", "tools"],
      stack: ["Python", "Flask", "WebSockets", "SQLite", "DuckDB", "Parquet", "Optuna", "Grafana", "systemd"],
      summary:
        "A production trading system for NSE equities, index options, futures and MCX commodities. Paper, live and backtest share one code path, and the backtester replays the real strategy code on a virtual clock.",
      highlights: [
        { value: "29", label: "live strategies across options, equities, futures and commodities" },
        { value: "~50,800", label: "lines of Python, 394 commits in ten weeks, solo" },
        { value: "216", label: "tests in CI, plus lint, secret scanning and dependency audit" },
        { value: "₹0", label: "infrastructure cost on two free-tier cloud VMs" },
      ],
      cover: { type: "image", src: "assets/img/covers/trading.svg", alt: "Illustration: candlestick chart with VWAP, entry and exit markers, the strategy mix and key numbers" },
      gallery: [
        { src: "assets/img/covers/trading.svg", alt: "Strategy mix and key numbers", caption: "29 live strategies: 22 on index options, 4 on equities, 2 on MCX commodities and 1 on futures. The chart is an illustration." },
        { src: "assets/img/trading/architecture-at-a-glance.webp", alt: "Architecture: data sources, one market data facade, 29 strategy loops, paper and live execution, SQLite and DuckDB storage", caption: "Strategies read all data through one facade. Paper and live orders share one execution path, and cold snapshots archive to Parquet." },
        { src: "assets/img/trading/architecture.webp", alt: "Architecture: data sources, hubs, strategies, persistence and backtest", caption: "The backtester swaps the live data layer for a replay layer and a virtual clock, then runs the unchanged strategy files." },
      ],
      body: [
        "The platform runs 29 strategies across NSE equities, NIFTY, BANKNIFTY and SENSEX options, NIFTY futures, and Gold and Crude Oil options on MCX. It trades through a Zerodha account, takes live data from Angel One with Yahoo Finance as a fallback, and runs from 09:00 to 23:30, six days a week.",
        "The engineering centres on correctness and uptime. A stateful financial process has to stay alive for fourteen hours a day inside 1 GB of RAM, never invent a price, never place an order twice, and produce numbers that justify changing live parameters. Paper and live share one execution path, so paper P&L reflects what a live run would have done, and a reconciler reports any drift between strategy state and actual positions as a metric.",
        "The backtester replays the real strategy files under a virtual clock, with grid sweeps, Optuna optimization, walk-forward validation and a data-fidelity grade for every run. A clean rebuild, AlgoPulse, moves the design to FastAPI, asyncio, a typed event bus, PostgreSQL with TimescaleDB and a Next.js dashboard.",
      ],
      points: [
        "One market data facade with caching, throttling and backoff. Switching the data source from NSE to Angel One changed one layer and zero strategies.",
        "Two-tier storage: hot state in SQLite, cold option-chain snapshots in Parquet queried through DuckDB with capped memory.",
        "Diagnosed and contained a SIGBUS crash from memory-mapped Parquet and an eventlet SSL recursion bug, keeping the real-time dashboard intact.",
        "Self-hosted monitoring on a second VM: Prometheus-format metrics into VictoriaMetrics, logs into Loki, Grafana dashboards and GlitchTip for exceptions.",
        "Mobile-friendly web dashboard, a Textual terminal client, and a Telegram bot that starts and stops strategies and restarts the service out of band.",
        "Every write endpoint sits behind a key check with constant-time comparison and short-lived session tokens. Heavy endpoints are rate limited.",
      ],
      links: [],
    },
    {
      id: "yantramitra",
      title: "YantraMitra",
      tagline: "A hands-free voice co-pilot for plant maintenance technicians",
      year: "2026",
      kind: "Hackathon",
      featured: true,
      filters: ["ai"],
      stack: ["Gemini Live API", "FastAPI", "WebSockets", "Vertex AI Search", "Firestore", "Cloud Run", "Google ADK"],
      summary:
        "Technicians speak in Telugu, Hindi, Tamil, Marathi or English, mixed freely. The agent answers from manuals, shift chats, past work orders and live sensor data, and files a work order only after a spoken read-back and a clear yes.",
      highlights: [
        { value: "26/27", label: "voice test runs passed, from clean audio down to 0 dB plant noise" },
        { value: "1.8 s", label: "median from end of speech to first spoken word" },
        { value: "3/3", label: "mid-answer interruptions handled" },
        { value: "19", label: "plant documents searched, in three languages" },
      ],
      cover: { type: "image", src: "assets/img/covers/yantramitra.svg", alt: "Cover: a Telugu and Hindi conversation with the voice agent that ends in a verified work order" },
      gallery: [
        { src: "assets/img/yantramitra/work-order.webp", alt: "A Telugu and Hindi conversation that ends in a verified work order", caption: "A technician asks in Telugu. The answer cites its sources, and the work order is verified by reading it back from the maintenance API." },
        { src: "assets/img/yantramitra/readback.webp", alt: "The agent reading back a work order before creating it", caption: "Every work order is read back aloud and waits for the technician's yes." },
        { src: "assets/img/yantramitra/supervisor-board.webp", alt: "Supervisor board with work orders and permit requests", caption: "The supervisor board shows each work order with its evidence. Isolation permits require a shift in-charge's approval." },
        { src: "assets/img/yantramitra/architecture.webp", alt: "Architecture diagram: browser, Cloud Run, Gemini Live, Vertex AI Search, maintenance API", caption: "Browser audio streams over a WebSocket to FastAPI on Cloud Run, which runs the Gemini Live session and its tools." },
        { src: "assets/img/yantramitra/confirm-execute-verify.webp", alt: "Confirm, execute, verify flow diagram", caption: "Confirm, execute, verify. The consent check runs in code on the transcript." },
        { src: "assets/img/yantramitra/eval-by-noise.webp", alt: "Chart of voice evaluation results by noise level", caption: "Voice evaluation across five languages at clean, 5 dB and 0 dB signal-to-noise." },
      ],
      body: [
        "A technician at a noisy kiln fan asks: 'Kiln ID fan lo vibration ekkuva undi, last time em chesaru?' YantraMitra understands the code-mixed speech, checks live readings and alarms, searches manuals, SOPs, the reliability wiki, shift chats and past work orders, and answers in Telugu with its sources named.",
        "It reads the recent history of every sensor, so it reports that a motor current is normal now and crossed its alarm twice in the last five minutes. Asked for a work order, it drafts one, reads it back, and executes only on a clear yes. 'Haan, lekin P2 rakho' counts as a change request, and the code treats it that way.",
        "Built for Build with Google Gemini (Hack2skill). Plant data, manuals and history in the demo are synthetic.",
      ],
      points: [
        "The consent gate is enforced in code: the action stays locked until the transcript holds a yes to the read-back.",
        "The maintenance system is a real REST API backed by Firestore, so connecting a different maintenance system is a configuration change.",
        "Jobs that need isolation become permit requests that only a shift in-charge can approve.",
        "Cost controls: a project budget with automatic billing cut-off, a single Cloud Run instance with scale to zero, and a daily voice-minute cap.",
      ],
      links: [
        { label: "Live demo", url: "https://yantramitra-8567287533.asia-south1.run.app" },
        { label: "GitHub", url: "https://github.com/Lozsku/yantramitra" },
      ],
    },
    {
      id: "vllm-pr",
      title: "Pull request to vLLM",
      tagline: "171 repeated startup warnings become 2, with the full list kept for debugging",
      year: "2026",
      kind: "Open source",
      filters: ["ai", "systems", "opensource"],
      stack: ["Python", "PyTorch", "vLLM", "pytest"],
      summary:
        "While racing my own server against vLLM, I saw it print the same warning 171 times at startup. I traced it to the weight loader and opened a pull request that groups the warnings. It is open and waiting for review.",
      highlights: [
        { value: "171 → 2", label: "warnings when Qwen3-0.6B starts on a Tesla T4" },
        { value: "323 → 153", label: "startup log lines with half precision" },
        { value: "24 of 24", label: "test answers identical before and after" },
        { value: "+32 / -10", label: "lines, in one file" },
      ],
      cover: { type: "image", src: "assets/img/covers/vllm-pr.svg", alt: "Cover: a wall of 171 startup warnings before the change and two summary lines after it" },
      gallery: [],
      body: [
        "vLLM warns when a weight in the checkpoint has a different number format from the model. When the whole model is converted, that means one warning per weight, and a mismatch that matters is easy to miss.",
        "The change writes one warning for each pair of formats, with a count and an example, and moves the per-weight lines to debug mode. The summary also appears when loading fails, because that is when the clue helps most.",
      ],
      points: [
        "Tested with vllm serve on a Tesla T4 in three configurations, on the same official build with and without the change.",
        "Loaded weights are bit-identical before and after, checked on the CPU for two conversions.",
        "Checked against existing issues and pull requests, and follows up on two merged ones. AI assistance is disclosed in the pull request, as vLLM asks.",
      ],
      links: [{ label: "Pull request", url: "https://github.com/vllm-project/vllm/pull/77265" }],
    },
    {
      id: "shipgate",
      title: "ShipGate",
      tagline: "A coding task factory where execution decides what ships",
      year: "2026",
      kind: "Hackathon",
      filters: ["ai", "tools"],
      stack: ["Python", "Docker", "Harbor", "pytest", "Mutation testing", "Claude", "Gemini"],
      summary:
        "Reads a real open source repository and produces feature-development tasks for coding agents, each with a spec, a reference patch and tests proven in Docker.",
      highlights: [
        { value: "5", label: "validated tasks on pallets/click" },
        { value: "0.96 to 1.00", label: "mutation scores of the reference patches" },
        { value: "2,434", label: "existing tests kept green" },
        { value: "0.0", label: "reward for a test-tampering agent" },
      ],
      cover: { type: "image", src: "assets/img/covers/shipgate.svg", alt: "Terminal view of the seven pipeline stages and the five generated tasks with their mutation scores" },
      gallery: [],
      body: [
        "I led team ShipGate in the Innodata AI Hackathon, coding task factory track. The pipeline pins a commit, maps the public API, has a model propose candidate features, and generates the instructions, a reference patch and feature tests for each.",
        "Execution makes the final call. In Docker with no network, the patch must apply cleanly, the new tests must fail before it and pass after it, the full suite must stay green across three reruns, and mutation testing must kill at least 70% of mutants. Failures return to the model as a repair loop.",
      ],
      points: [
        "Every task passes the linter, scores 0.0 with a do-nothing agent and 1.0 with the reference solution.",
        "The verifier runs in a separate container and restores the original tests, so editing or deleting tests earns nothing. A tampering agent scored 0.0.",
        "Claude and Gemini run through the same prompts and the same validator.",
      ],
      links: [{ label: "GitHub", url: "https://github.com/Lozsku/ShipGate" }],
    },
    {
      id: "campaign-agent",
      title: "Campaign budget agent",
      tagline: "A Claude tool-calling agent that plans ad budgets, built in 24 hours",
      year: "2026",
      kind: "Hackathon",
      private: true,
      filters: ["ai"],
      stack: ["Python", "Claude API", "Tool calling", "uv", "FFmpeg"],
      summary:
        "HackerRank Orchestrate, December 2026: an agent that acts as a media planner across 500 budget requests, with an evaluator that reviews every decision.",
      highlights: [
        { value: "500", label: "budget requests planned" },
        { value: "12", label: "tools, including image and video-frame inspection" },
        { value: "37/37", label: "sample allocations reproduced" },
        { value: "270/270", label: "sample metrics reproduced" },
      ],
      cover: { type: "image", src: "assets/img/covers/campaign-agent.svg", alt: "Cover: budget request, Claude agent loop with 12 tools, plan validator and evaluator" },
      gallery: [
        { src: "assets/img/campaign-agent/architecture.svg", alt: "Agent architecture diagram", caption: "Claude calls tools over the data as it stood on each request's cutoff date. A validator checks every plan before it is accepted." },
        { src: "assets/img/campaign-agent/fundable-evidence.webp", alt: "Chart of which ad placements can be funded", caption: "Only 61% of 1,574 ad and placement pairs were fundable. The rest were pending, unavailable or over a limit." },
      ],
      body: [
        "For each request the agent reads the client brief and the agency's records as of the cutoff date, decides which ads to fund, where to run them and how to split the budget, and recommends creative changes or A/B tests where the evidence supports them.",
        "I started with the 37 worked samples. A cutoff-aware data layer plus one default rule reproduced every sample allocation and metric, which validated the data handling before any model call.",
      ],
      points: [
        "The cutoff date is enforced in code, so the agent only sees data available at decision time.",
        "A plan validator with a repair loop, deterministic metrics and citations, and a rule-based fallback.",
        "An evaluator with per-case checks on evidence, reasoning and decision, plus an LLM judge with structured output.",
      ],
      links: [],
    },
    {
      id: "saathi",
      title: "Saathi",
      tagline: "A voice-first agent that finds the welfare schemes a family can claim",
      year: "2026",
      kind: "Hackathon",
      filters: ["ai"],
      stack: ["Python", "Gemini", "Web Speech API", "Rules engine"],
      summary:
        "One spoken sentence about a household, in any of six languages, returns every government scheme it qualifies for, the reasons, the total value, and the steps to apply.",
      highlights: [
        { value: "6", label: "languages, answers read aloud" },
        { value: "100%", label: "of eligibility decisions made by auditable rules" },
        { value: "Offline", label: "deterministic fallback with no AI key" },
      ],
      cover: { type: "image", src: "assets/img/covers/saathi.svg", alt: "Saathi: six languages and the flow from speech to profile, rules engine, schemes and application steps" },
      gallery: [],
      body: [
        "India runs thousands of welfare schemes, and the people who need them most often cannot find them, read the forms, or receive the money because a bank account is unlinked. Saathi brings the schemes to the household.",
        "Eligibility is computed in code. The language model turns speech into a structured profile and narrates the engine's verdict, so every scheme and every rupee figure on screen comes from an auditable rule. Each card lists exactly why the household qualifies.",
      ],
      points: [
        "English, Hindi, Bengali, Tamil, Telugu and Marathi. A new language is a registry entry and a string table.",
        "An application pack per scheme, with bank linking placed first when it is missing.",
        "Runs on Gemini, OpenAI or a local model, and fully offline without one.",
      ],
      links: [{ label: "GitHub", url: "https://github.com/Lozsku/saathi-welfare-agent" }],
    },
    {
      id: "vayu",
      title: "Vayu",
      tagline: "Plain-language air quality decisions, backed by a forecast",
      year: "2026",
      kind: "Hackathon",
      filters: ["ai", "ml"],
      stack: ["Python", "SQLite", "Time-series forecasting", "Anomaly detection", "Gemini"],
      summary:
        "Ask whether it is safe for a child to play outside in Delhi this evening and get a specific answer, grounded in the AQI, a 24-hour forecast and recent pollution spikes.",
      highlights: [
        { value: "24 h", label: "forecast with a confidence band" },
        { value: "6", label: "cities, 12 stations" },
        { value: "< 1 s", label: "from question to decision" },
      ],
      cover: { type: "image", src: "assets/img/covers/vayu.svg", alt: "Cover: city AQI list, the Delhi decision card and a 7-day history with a 24-hour forecast" },
      gallery: [
        { src: "assets/img/vayu/dashboard.webp", alt: "Vayu dashboard", caption: "Cities ranked by air quality, a 7-day history with a 24-hour forecast, and detected pollution episodes." },
        { src: "assets/img/vayu/ask.webp", alt: "Vayu answering a question", caption: "Each answer includes a 'Why this answer?' panel with the numbers behind it." },
      ],
      body: [
        "Vayu turns air quality data into decisions. It computes the standard AQI from US EPA breakpoints, forecasts the next 24 hours from an hour-of-day profile and the recent trend, and flags pollution episodes with a rolling median and MAD z-score.",
        "The language model narrates facts the engine computed, and the guidance adapts for children, older people, asthma, pregnancy and outdoor exercise.",
      ],
      points: [
        "Dominant pollutant attribution for PM2.5, PM10, NO₂ and ozone.",
        "A live cross-city alerts feed for local officials.",
        "A deterministic composer keeps it working offline without an AI key.",
      ],
      links: [{ label: "GitHub", url: "https://github.com/Lozsku/vayu-air-intelligence" }],
    },
    {
      id: "insiderpulse",
      title: "InsiderPulse",
      tagline: "SEC filing alerts, summarized by Claude in under a minute",
      year: "2026",
      kind: "Personal",
      private: true,
      filters: ["ai", "tools"],
      stack: ["Next.js", "FastAPI", "PostgreSQL", "pgvector", "Claude API", "Stripe"],
      summary:
        "Polls SEC EDGAR every 10 seconds, summarizes each filing with Claude, scores its materiality, and pushes alerts to Telegram, Discord and email.",
      highlights: [
        { value: "10 s", label: "EDGAR polling interval" },
        { value: "< 60 s", label: "from filing to alert" },
        { value: "0 to 100", label: "materiality score per filing" },
      ],
      cover: { type: "image", src: "assets/img/covers/insiderpulse.svg", alt: "Flow: SEC EDGAR to Claude summary to alerts, with cluster-buy detection" },
      gallery: [],
      body: [
        "Material news often sits deep inside long filings. InsiderPulse reads 8-Ks, Form 4s and 13Fs as they land, writes a headline, materiality score, sentiment and tags for each, and delivers alerts to the channels traders already use.",
      ],
      points: [
        "Cluster-buy detection flags two or more insiders buying within 14 days.",
        "A public weekly leaderboard of insider buys and generated ticker pages.",
        "Stripe checkout with signed webhooks, and a daily digest email.",
      ],
      links: [],
    },
    {
      id: "cs-lab",
      title: "CS Lab",
      tagline: "A spaced-repetition study app where code answers really run",
      year: "2026",
      kind: "Personal",
      private: true,
      filters: ["tools"],
      stack: ["Python", "JavaScript", "SQLite", "C++ toolchain"],
      summary:
        "Eleven computer science subjects in 1,940 cards. C++ answers are compiled and tested, Python runs, and SQL executes against SQLite, so any correct solution counts.",
      highlights: [
        { value: "1,940", label: "cards in 104 decks" },
        { value: "171", label: "lessons with 656 diagrams" },
        { value: "11", label: "subjects, from C++ to system design" },
      ],
      cover: { type: "image", src: "assets/img/covers/cs-lab.svg", alt: "A CS Lab card about subnet sizes, answered correctly, with deck statistics" },
      gallery: [],
      body: [
        "CS Lab covers C++, networks, operating systems, system design, machine learning, databases, concurrency, security, Linux and Git. Mistakes are explained in plain English, including memory bugs and data races, with the exact line.",
      ],
      points: [
        "Missed cards return in the same session; known cards return after 1, 3, 7, 16 and 35 days.",
        "Deck sessions, mixed review, weak spots, a 60-second speed round and timed mock interviews.",
        "Runs offline and stores progress locally.",
      ],
      links: [],
    },
    {
      id: "notes",
      title: "Interview notes library",
      tagline: "1,200 pages of first-principles engineering notes, typeset in LaTeX",
      year: "2026",
      kind: "Personal",
      filters: ["tools"],
      stack: ["LaTeX", "Markdown", "HTML flashcards"],
      summary:
        "A bookmarked PDF library for software engineering and ML interviews, with generated flashcards and a one-night cheat sheet.",
      highlights: [
        { value: "38", label: "editions" },
        { value: "1,200+", label: "pages" },
        { value: "240+", label: "flashcards" },
      ],
      cover: { type: "image", src: "assets/img/covers/notes.svg", alt: "Cover: nine topic volumes on a shelf with the library's page, edition and flashcard counts" },
      gallery: [
        { src: "assets/img/notes-cover.webp", alt: "Pages from the notes library: the cover and two Operating Systems pages", caption: "Real pages from the library: the title page and two Operating Systems pages, each with diagrams, examples and interview questions." },
      ],
      body: [
        "Every topic follows one structure: why it exists, core concepts, diagrams, real-world examples, interview questions, common mistakes and a cheat sheet.",
      ],
      points: [],
      links: [{ label: "GitHub", url: "https://github.com/Lozsku/Notes" }],
    },
    {
      id: "virtual-try-on",
      title: "Virtual try-on with sharper fabric detail",
      tagline: "B.Tech project with Prof. Brejesh Lall, IIT Delhi",
      year: "2023",
      kind: "Research",
      private: true,
      filters: ["ml"],
      stack: ["PyTorch", "Computer vision", "AdaIN"],
      summary:
        "Improved garment texture in the GP-VTON virtual try-on model with Adaptive Instance Normalization and refined skin map estimation.",
      highlights: [],
      cover: { type: "image", src: "assets/img/covers/virtual-try-on.svg", alt: "Cover: garment feature fields before and after Adaptive Instance Normalization, with the AdaIN formula" },
      gallery: [
        { src: "assets/img/virtual-try-on/adain-garment.webp", alt: "Warped garment features before and after Adaptive Instance Normalization", caption: "Adaptive Instance Normalization carries texture from the previous flow block into the current one." },
      ],
      body: [
        "GP-VTON warps a garment onto a person, and complex prints tend to blur along the way. I added Adaptive Instance Normalization between flow blocks to preserve texture and refined the skin map estimate, producing more photorealistic results on detailed fabrics.",
      ],
      points: [],
      links: [{ label: "GP-VTON paper", url: "https://arxiv.org/abs/2303.13756" }],
    },
    {
      id: "systems-coursework",
      title: "Systems work at IIT Delhi",
      tagline: "Kernels, GPUs, MPI, a Prolog interpreter and more",
      year: "2022 to 2024",
      kind: "Coursework",
      filters: ["systems", "coursework"],
      stack: ["C", "C++", "CUDA", "MPI", "OpenMP", "OCaml", "Python"],
      summary:
        "Copy-on-write fork and disk swapping in xv6, LeNet-5 in CUDA, distributed maze solving with MPI, and a Prolog interpreter in OCaml.",
      highlights: [],
      cover: { type: "image", src: "assets/img/covers/coursework.svg", alt: "Six systems projects: xv6, CUDA, MPI, OCaml, FP-tree and UDP" },
      gallery: [],
      body: [
        "Each course has a written journal covering the problem, what I built and what it taught me. These are the strongest pieces.",
      ],
      points: [
        "Operating systems: four xv6 kernel labs, then copy-on-write fork and page swapping to disk.",
        "Parallel programming: LU decomposition with Pthreads and OpenMP, LeNet-5 with CUDA kernels and streams, and maze generation and solving with MPI.",
        "Programming languages: lexer, parser, type checker, SECD machine and a complete Prolog interpreter in OCaml.",
        "Data mining: an FP-tree miner that compresses transaction data, frequent subgraph mining, and graph neural networks.",
        "Networks and security: reliable file transfer with congestion control over UDP, and cryptanalysis of weak AES.",
      ],
      links: [
        { label: "Operating systems", url: "https://github.com/Lozsku/col331-operating-systems" },
        { label: "Parallel programming", url: "https://github.com/Lozsku/col380-parallel-distributed" },
        { label: "Programming languages", url: "https://github.com/Lozsku/col226-programming-languages" },
        { label: "Data mining", url: "https://github.com/Lozsku/col761-data-mining" },
        { label: "Networks", url: "https://github.com/Lozsku/col334-computer-networks" },
        { label: "Security", url: "https://github.com/Lozsku/sil765-network-security" },
      ],
    },
    {
      id: "maze-game",
      title: "Two-player campus maze game",
      tagline: "A networked C++ game set on the IIT Delhi campus",
      year: "2022",
      kind: "Coursework",
      filters: ["systems", "coursework"],
      stack: ["C++", "SDL2", "Sockets", "Tiled"],
      summary:
        "A two-player race across a hand-built map of the IIT Delhi campus, played over sockets, with sound, hints, obstacles and levels.",
      highlights: [],
      cover: { type: "image", src: "assets/img/covers/maze-game.svg", alt: "Cover: a two-player maze with campus landmarks" },
      gallery: [
        { src: "assets/img/maze-game/campus-map.webp", alt: "Tile map of the IIT Delhi campus", caption: "The campus map, built in Tiled: hostels, sports grounds, shops and the lake." },
      ],
      body: [
        "Built with a teammate for a software design course. Players race across campus managing health, coins and speed, collecting hints and avoiding obstacles through a series of levels.",
      ],
      points: [],
      links: [{ label: "GitHub", url: "https://github.com/Lozsku/COP-GAME" }],
    },
    {
      id: "curriculum-to-video",
      title: "Curriculum to video, written in code",
      tagline: "A pipeline that turns a course outline into a narrated, animated explainer",
      year: "2026",
      kind: "Personal",
      private: true,
      filters: ["ai", "tools"],
      stack: ["Python", "Gemini TTS", "HyperFrames", "HTML and SVG", "FFmpeg", "Node.js"],
      summary:
        "A curriculum and narration script in Python becomes a narrated 1080p video: Gemini voices each part, every scene renders as an animated diagram, and HyperFrames outputs the MP4.",
      highlights: [
        { value: "42", label: "animated scenes in the Operating Systems course" },
        { value: "~10 min", label: "1920×1080 video at 30 fps, with narration" },
        { value: "8", label: "narration parts, sized to the free TTS tier" },
        { value: "60", label: "icons themed inline, zero stock footage" },
      ],
      cover: { type: "image", src: "assets/img/covers/curriculum-to-video.svg", alt: "Cover: the pipeline from scenes.py to MP4, a film strip of generated scenes and the narration waveform" },
      intro: { type: "video", src: "assets/video/os-course-preview.mp4", poster: "assets/img/video-pipeline/title.webp", alt: "Preview of the generated Operating Systems course video", caption: "A 20-second preview of the generated course, six scenes at near real time." },
      gallery: [
        { src: "assets/img/video-pipeline/poster.webp", alt: "Video frame: paging diagram with logical pages mapped to physical frames", caption: "Paging, drawn as a diagram. Every scene in the course is visual first." },
        { src: "assets/img/video-pipeline/scene-120.webp", alt: "Another frame from the generated course video", caption: "Each scene is an HTML and SVG composition with timed transitions." },
      ],
      body: [
        "The video is code. A scenes file holds the curriculum and the narration for each scene. A script sends the narration to Gemini text-to-speech, and a builder combines scenes, audio and icons into one HTML composition that HyperFrames renders to MP4.",
        "The worked example is a complete Operating Systems course covering booting, processes, scheduling, memory, paging and file systems in 42 scenes. The second version redrew every scene as a diagram or icon layout, which made the course far easier to follow.",
        "The repository works as a template: copy the demo folder, write a new scenes file, and run the same four commands.",
      ],
      points: [
        "Scenes are grouped into parts, and each part is one continuous TTS request. The voice stays consistent and usage stays inside the free tier's daily limit.",
        "Measured audio length drives scene timing, so visuals stay in sync with narration.",
        "Lint, validate and snapshot steps catch problems before the slow render.",
      ],
      links: [],
    },
  ],

  filters: [
    { id: "all", label: "All" },
    { id: "ai", label: "Agents and LLMs" },
    { id: "ml", label: "Machine learning" },
    { id: "systems", label: "Systems" },
    { id: "opensource", label: "Open source" },
    { id: "tools", label: "Tools" },
    { id: "coursework", label: "Coursework" },
  ],

  experience: [
    {
      title: "Senior Software Engineer",
      org: "Enterprise software",
      when: "Jul 2024 to now",
      where: "Bengaluru",
      summary:
        "I own monitoring and alerting for large enterprise customers, from requirements and design through production support.",
      points: [
        "Built forecasting models in Python that predict each business metric and set alert thresholds from the forecast, cutting false alarms for the on-call team.",
        "Connected alerts to automated remediation with Ansible AWX playbooks and ServiceNow, so recurring incidents resolve on their own.",
        "Built feature pipelines (lag features, rolling means, IQR outlier scores) that feed live alerting and root cause analysis.",
        "Deployed services on Kubernetes with Helm across AWS and Azure, and serve as an escalation point for critical incidents.",
      ],
      learned:
        "Production data is noisy and seasonal, so baselines must adapt to it. A clear root-cause write-up and a solid runbook are part of the fix.",
      tools: ["Python", "SQL", "Kubernetes", "Helm", "AWS", "Azure", "Splunk", "AppDynamics", "Ansible AWX", "ServiceNow"],
    },
    {
      title: "Research Intern",
      org: "Samsung R&D Institute, Bangalore",
      when: "May to Jul 2023",
      where: "Bangalore",
      summary: "Deep learning for binaural sound source localization.",
      points: [
        "Built a deep neural network in Python that learns the direct-path relative transfer function, holding its accuracy under strong noise and reverberation.",
        "Beat MUSIC, TDOA, GCC-PHAT, an RNN and classical ITD/IID methods on localization error across noise and reverb levels.",
      ],
      learned: "",
      tools: ["Python", "Deep learning", "Audio signal processing"],
    },
    {
      title: "B.Tech, Computer Science and Engineering",
      org: "Indian Institute of Technology Delhi",
      logo: "assets/img/iitd-logo.svg",
      when: "2020 to 2024",
      where: "New Delhi",
      summary:
        "Operating systems, parallel programming, machine learning, computer vision, data mining, networks and security. B.Tech project on virtual try-on with Prof. Brejesh Lall.",
      points: [],
      learned: "",
      tools: [],
    },
  ],

  skills: [
    { group: "Machine learning", items: ["PyTorch", "MLX", "Transformers", "LLM training and inference", "LLM serving", "vLLM", "CUDA", "scikit-learn", "Computer vision", "Time series"] },
    { group: "Agents and LLM apps", items: ["Claude API", "Gemini Live API", "Tool calling", "Vertex AI Search", "Google ADK", "Evaluation and LLM judges"] },
    { group: "Languages", items: ["Python", "Go", "C++", "C", "SQL", "JavaScript", "OCaml", "Java", "Bash"] },
    { group: "Backend and data", items: ["FastAPI", "Flask", "WebSockets", "Server-Sent Events", "PostgreSQL", "TimescaleDB", "DuckDB", "Redis", "SQLite", "Firestore"] },
    { group: "Cloud and operations", items: ["Docker", "Kubernetes", "Helm", "Google Cloud Run", "AWS", "Azure", "GitHub Actions", "Grafana", "Prometheus", "OpenTelemetry", "Splunk", "AppDynamics"] },
    { group: "Systems", items: ["Raft", "Deterministic simulation testing", "xv6", "Pthreads", "OpenMP", "MPI", "Sockets", "Linux", "systemd"] },
  ],

  achievements: [
    { value: "AIR 49", title: "JEE Main 2020", text: "All India Rank 49 among about 1.1 million candidates." },
    { value: "KVPY", title: "KVPY Scholar", text: "Kishore Vaigyanik Protsahan Yojana fellowship, Department of Science and Technology, Government of India." },
    { value: "#1", title: "NMTSC 2016", text: "First rank nationally in the National Mathematics Talent Search Competition." },
    { value: "AIR 16", title: "AMTI 2016", text: "Junior final of the Association of Mathematics Teachers of India." },
    { value: "5", title: "AI hackathon builds in 2026", text: "YantraMitra (Build with Google Gemini), Saathi and Vayu (Gen AI Academy APAC), ShipGate as team lead (Innodata AI Hackathon), and HackerRank Orchestrate." },
  ],

  contact: {
    heading: "Get in touch",
    text: "Open to senior engineering and ML roles, collaborations, and hard problems. Email gets the fastest reply.",
  },
};
