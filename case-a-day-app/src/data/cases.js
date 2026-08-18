// This file holds all the learning content: the tech glossary, the CRISP-DM
// framework explainer, and every case study. To add a new case study later,
// copy one of the objects in the `cases` array below and fill in your own text.

export const framework = [
  {
    stage: "Business Understanding",
    analogy: "\u201cWhy are we opening this restaurant, and how do we make money?\u201d",
    meaning:
      "Define the business problem, the KPIs (revenue, retention, cost saved), and what \u2018success\u2019 looks like in real money \u2014 not just accuracy.",
  },
  {
    stage: "Data Understanding",
    analogy: "\u201cWhat ingredients do we have, and are they fresh and complete?\u201d",
    meaning:
      "Identify what raw data exists (logs, transactions, clicks), where it comes from, and how messy or incomplete it is.",
  },
  {
    stage: "Modelling & Approach",
    analogy: "\u201cDo we cook a simple sandwich, or a complex souffl\u00e9?\u201d",
    meaning:
      "Pick an approach \u2014 a simple rule, classic machine learning, or deep learning \u2014 based on the data and the problem, not because it's trendy.",
  },
  {
    stage: "Evaluation",
    analogy: "\u201cDoes it taste good, AND is it profitable to make?\u201d",
    meaning:
      "Check both technical metrics (precision, recall) and business metrics (money saved, users kept). A 99%-accurate model can still lose money.",
  },
  {
    stage: "Deployment & Impact",
    analogy: "\u201cServing the dish to real customers, every night, and watching if they return.\u201d",
    meaning:
      "Ship the model into a live system, monitor it in production, and track its real-world impact over time.",
  },
];

// Every technology tag used across the case studies is defined once, here.
// TechTag components look up their explanation from this object.
export const glossary = {
  PostgreSQL: {
    layer: "dbms",
    text: "A SQL database that stores structured data in strict, organized tables \u2014 like a very reliable spreadsheet. Good for anything that must always be exactly correct, like account balances.",
  },
  MongoDB: {
    layer: "dbms",
    text: "A NoSQL database that stores flexible, document-shaped data (like JSON). Good for data whose shape changes often, like user activity logs.",
  },
  Cassandra: {
    layer: "dbms",
    text: "A NoSQL database built to handle huge amounts of fast, spread-out writes across many machines \u2014 used when data is generated non-stop from many locations at once.",
  },
  Redis: {
    layer: "dbms",
    text: "An in-memory (RAM-based) store used as a cache. It's extremely fast but temporary \u2014 used to avoid slow database lookups for things needed instantly.",
  },
  "vector index": {
    layer: "dbms",
    text: "A special kind of index built to quickly find items that are 'similar' to each other, based on numeric representations (embeddings) \u2014 used heavily in recommendation systems.",
  },
  Kafka: {
    layer: "backend",
    text: "A message queue \u2014 think of it as a conveyor belt that lets different parts of a system pass events to each other in real time, without waiting on one another.",
  },
  FastAPI: {
    layer: "backend",
    text: "A Python framework for building the 'waiter' of a system \u2014 the server that receives a request, does some work, and sends back a response.",
  },
  "Node.js": {
    layer: "backend",
    text: "A JavaScript runtime commonly used to build backend servers \u2014 the same language as the frontend, running on the server instead of the browser.",
  },
  Microservices: {
    layer: "backend",
    text: "Splitting one big program into many small, independent services (e.g. 'payment service', 'fraud service') that each do one job and talk to each other.",
  },
  React: {
    layer: "frontend",
    text: "A JavaScript library for building interactive web pages \u2014 buttons, forms, and dashboards that update without a full page reload.",
  },
  Flutter: {
    layer: "frontend",
    text: "A framework that lets you write one codebase and get a native-feeling app on both iPhone and Android.",
  },
  Spark: {
    layer: "ml",
    text: "A tool for processing datasets too large to fit on one computer, by spreading the work across a cluster of machines.",
  },
  XGBoost: {
    layer: "ml",
    text: "A very fast, very accurate algorithm for structured/table data (rows and columns). It's the default first choice for things like fraud detection or demand forecasting.",
  },
  "time-series models": {
    layer: "ml",
    text: "Statistical or ML models specifically designed to predict future values from past patterns over time \u2014 e.g. predicting tomorrow's demand from the last 30 days.",
  },
  PyTorch: {
    layer: "ml",
    text: "A deep learning framework used to build neural networks \u2014 typically for less structured data like images, text, or complex patterns.",
  },
  Docker: {
    layer: "ml",
    text: "Packages an app and everything it needs into one portable 'box' so it runs the same way on any computer.",
  },
  Kubernetes: {
    layer: "ml",
    text: "Automatically manages many Docker 'boxes' at once \u2014 restarting failed ones and adding more when traffic spikes.",
  },
  "BI dashboard": {
    layer: "analytics",
    text: "A visual reporting tool (like Power BI or Tableau) that turns raw numbers into charts business teams can actually use to make decisions.",
  },
  "A/B testing platform": {
    layer: "analytics",
    text: "A system for showing two different versions of a product to different users, then measuring which version actually performs better in the real world.",
  },
  "Geospatial dashboards": {
    layer: "analytics",
    text: "Map-based visual tools that let operations teams see and monitor location-based data (like driver positions or delivery zones) live.",
  },
};

export const layerMeta = {
  dbms: { label: "Database", color: "#2E7D6B" },
  backend: { label: "Backend", color: "#3B4F8A" },
  frontend: { label: "Frontend", color: "#B8552F" },
  ml: { label: "ML Infra", color: "#9A7B1F" },
  analytics: { label: "Analytics", color: "#7A4CA0" },
};

export const cases = [
  {
    id: 1,
    domain: "Fintech / Banking",
    title: "Real-Time Credit Card Fraud Detection",
    business:
      "A payment processor (think Visa, Mastercard, or a fintech like Razorpay) sits between merchants and banks, earning a small fee on every transaction. Its whole value is trust: transactions must be fast, reliable, and safe. Every fraud it misses is a direct money loss; every legitimate purchase it wrongly blocks is an angry customer.",
    stages: {
      business:
        "Tell fraud apart from real purchases, in real time, before the transaction finishes. Key numbers to track: how much money is lost to fraud, how many good transactions get wrongly declined, and how much it costs to manually review a flagged case.",
      data: "A live stream of transactions (amount, location, device, time of day), each user's past transaction history, and lists of merchants/cards already known to be risky. The tricky part: a legitimate person traveling abroad can look just as 'unusual' as a fraudster.",
      modelling:
        "Start simple: a rule like 'flag if the amount is 10x this user's normal spend.' The real model is usually XGBoost, trained on engineered features like spending patterns and location changes. Because actual fraud is rare (often under 1% of transactions), special techniques are needed so the model doesn't just learn to say 'not fraud' every time.",
      evaluation:
        "Technical check: Precision and Recall specifically on the fraud cases (plain accuracy is misleading when fraud is so rare). Business check: money saved from blocked fraud vs. money lost from annoying good customers with false alarms.",
      deployment:
        "The check has to happen in under 50 milliseconds, or checkout feels slow. The model runs as its own small service, with key numbers pre-calculated and cached in Redis so it doesn't have to look things up slowly mid-checkout. Uncertain cases go to a human review queue instead of an automatic decision.",
    },
    stack: [
      { name: "PostgreSQL", note: "Stores confirmed transaction and account history that must always be exactly correct." },
      { name: "Redis", note: "Caches each user's risk data so a decision can be made in milliseconds." },
      { name: "Kafka", note: "Streams every transaction live between the payment system and the fraud checker." },
      { name: "FastAPI", note: "Runs the small service that receives a transaction and replies: approve, decline, or review." },
      { name: "XGBoost", note: "The model that actually scores how fraud-like a transaction looks." },
      { name: "Docker", note: "Packages the fraud-checking service so it runs the same way everywhere." },
      { name: "BI dashboard", note: "Lets the risk team see daily fraud and false-alarm trends at a glance." },
    ],
    prompt:
      "I'm a beginner AI & DS student studying a fintech case on real-time credit card fraud detection. It uses XGBoost for scoring, Kafka for real-time event streaming, and Redis for fast lookups, all needing to respond in under 50ms. The tricky part is that fraud is rare (imbalanced data) and there's a business trade-off between blocking fraud and annoying real customers with false alarms. Can you explain, in simple beginner terms, why imbalanced data is a problem for a model and one simple way to fix it?",
  },
  {
    id: 2,
    domain: "E-Commerce",
    title: "Product Recommendation Engine",
    business:
      "An online marketplace (think Amazon or Flipkart) earns money from product sales and seller fees. The better it is at showing you things you'll actually buy, the more money it makes per visit \u2014 so recommendations are one of the highest-value systems in the whole company.",
    stages: {
      business:
        "Show each shopper the handful of products, out of millions, that they're most likely to click and buy. Key numbers: click rate on recommendations, how often a click turns into a sale, and average amount spent per order.",
      data: "What people browsed, bought, or abandoned in their cart, plus details about every product (category, price, reviews). The hard part: brand-new users or brand-new products have no history at all yet \u2014 this is called the 'cold-start' problem.",
      modelling:
        "Start simple: 'people who bought this also bought that' (just counting co-occurrences). The real system usually combines that with looking at product similarity, and increasingly with models that turn users and products into lists of numbers (embeddings) so 'similar' things can be found quickly.",
      evaluation:
        "Technical check: out of the top few things recommended, how many did the person actually want? Business check: does a new recommendation model actually make more money than the old one, tested by showing each version to a different group of real users (an A/B test).",
      deployment:
        "Because there are millions of products, the system works in two quick steps: first, a fast rough filter narrows millions down to a few hundred candidates; then a slower, more careful step ranks just those few hundred. This two-step design exists purely to stay fast enough for a webpage to load quickly.",
    },
    stack: [
      { name: "MongoDB", note: "Stores fast-changing browsing and click history." },
      { name: "vector index", note: "Stores pre-calculated product 'fingerprints' for instant similarity lookups." },
      { name: "Node.js", note: "Serves the recommendation results the moment a page loads." },
      { name: "Kafka", note: "Streams live clicks and purchases into the system as they happen." },
      { name: "React", note: "Displays the 'Recommended for you' row you see on the page." },
      { name: "Spark", note: "Processes huge amounts of historical shopping data to train the models." },
      { name: "PyTorch", note: "Trains the deep learning model that turns users and products into comparable numbers." },
      { name: "A/B testing platform", note: "Proves whether a new recommendation model really makes more money." },
    ],
    prompt:
      "I'm a beginner AI & DS student studying an e-commerce case on product recommendations. It uses a two-step process (fast filtering, then careful ranking), collaborative filtering, and A/B testing to prove real revenue impact. Can you explain 'cold-start problem' and 'collaborative filtering' to me like I'm new to machine learning, with a simple everyday example?",
  },
  {
    id: 3,
    domain: "Logistics / Mobility",
    title: "Dynamic Ride-Pricing (Surge Pricing)",
    business:
      "A ride-hailing app (think Uber or Ola) connects riders and drivers and takes a cut of every fare. It owns no cars \u2014 its real product is the algorithm that balances how many riders want a ride against how many drivers are available, in every city, at every moment.",
    stages: {
      business:
        "Set a price that pulls enough drivers into busy areas (by raising it) without pushing away so many riders that they give up (by raising it too much). Key numbers: how much of the time drivers are earning, how long riders wait, and total marketplace revenue.",
      data: "Live location pings from every driver and rider, how many ride requests are coming in per area, and historical patterns like time of day, weather, and local events. The hard part: sudden one-off events (a concert ending, a storm) that history can't predict.",
      modelling:
        "Start simple: 'if requests are more than double the available drivers, raise the price.' The real system forecasts near-future demand per small area using models like XGBoost or time-series models, and that forecast feeds into the pricing.",
      evaluation:
        "Technical check: how close the demand forecast was to what actually happened. Business check: did driver availability and rider wait times actually improve \u2014 and importantly, did prices stay fair enough that people don't feel 'gouged' during emergencies.",
      deployment:
        "Every city/area runs its own pricing logic somewhat independently, so a surge in one city doesn't slow down pricing anywhere else. Prices update continuously, within seconds, as new requests and driver positions stream in. Human operators can manually cap prices during emergencies, overriding the algorithm.",
    },
    stack: [
      { name: "Cassandra", note: "Stores huge volumes of fast-arriving location data from every driver and rider." },
      { name: "Redis", note: "Caches the current 'how busy is this area right now' number for instant pricing." },
      { name: "Kafka", note: "Streams a constant flow of GPS pings and ride requests through the system." },
      { name: "Microservices", note: "Keeps each city/area's pricing logic separate, fast, and independent." },
      { name: "Flutter", note: "Powers the rider and driver apps that show live price and driver location." },
      { name: "Spark", note: "Processes historical location and demand data to train the forecasting models." },
      { name: "time-series models", note: "Predicts how much demand is coming in the next few minutes, per area." },
      { name: "Geospatial dashboards", note: "Let operations teams watch and, if needed, override pricing live on a map." },
    ],
    prompt:
      "I'm a beginner AI & DS student studying a mobility case on surge pricing for ride-hailing. It uses geo-based microservices, Kafka streaming, and demand forecasting to set real-time prices, with human 'circuit breakers' to cap prices during emergencies. Can you explain time-series forecasting to me simply, with an everyday example, and why a company would deliberately override its own algorithm?",
  },
];

// The roadmap of upcoming topics is shown as 'locked, coming soon' cards
// in the daily feed, so a beginner can see what's ahead without it being
// overwhelming on day one.
export const roadmap = [
  { domain: "Streaming / Media", topic: "How Netflix/Spotify decide what to show you next, and predict who's about to cancel." },
  { domain: "Healthcare", topic: "Predicting which discharged patients are likely to be readmitted to hospital." },
  { domain: "Fintech", topic: "Credit scoring for people with no traditional credit history, using alternative data." },
  { domain: "Logistics", topic: "How delivery apps decide the fastest order to visit multiple stops." },
  { domain: "Social Media", topic: "How a news feed decides what to show first, while limiting misinformation." },
  { domain: "EdTech", topic: "How apps like Duolingo adjust difficulty to match you in real time." },
  { domain: "Travel", topic: "Why flight and hotel prices change by the hour." },
  { domain: "Gaming", topic: "How games match players of similar skill without long queue times." },
  { domain: "Government", topic: "Detecting fraud in tax filings or benefit payments." },
  { domain: "Manufacturing", topic: "Predicting when a machine will break down before it actually does." },
];
