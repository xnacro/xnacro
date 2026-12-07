<picture>
  <source media="(max-width: 767px) and (prefers-reduced-motion: reduce)" srcset="./assets/builder-journey-mobile.svg#still">
  <source media="(max-width: 767px)" srcset="./assets/builder-journey-mobile.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/builder-journey.svg#still">
  <img src="./assets/builder-journey.svg" width="896" alt="Prince Tiwari’s builder pass and timeline. 2024: full-stack development. 2025: applied machine learning and hackathons. 2026: second at Cognithon, finalist at India Innovates, and semifinalist at Flipkart GRiD. Now: building SurakshaAI.">
</picture>

# Prince Tiwari

I’m a full-stack developer, founder of SurakshaAI, and a computer science undergraduate specializing in AI and machine learning. I build the data pipelines behind maps and the interfaces people use to explore them. My projects range from routing relief vehicles around damaged roads to estimating building heights from a single image.

## SurakshaAI · From incident reports to a street-level map

**260+ people used SurakshaAI in its first week.** As founder and lead developer, I designed the Dynamic Safety Index and built the path from a new report to a visible change on the map. A scheduled Node.js job reads RSS feeds, removes duplicate stories, classifies incidents, and writes them to MySQL.

The index combines those reports with historical crime data, road networks, nearby places, weather, and time of day. A Python service scores local grid cells. People can explore the risk heatmap, read community incident reports, or start a Guardian Mode session. I filed a patent application for the hyperlocal location intelligence system. [Open SurakshaAI](https://surakshaai.org/)

## Tech stack

<picture>
  <source media="(max-width: 767px) and (prefers-reduced-motion: reduce)" srcset="./assets/stack-atlas-mobile.svg#still">
  <source media="(max-width: 767px)" srcset="./assets/stack-atlas-mobile.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/stack-atlas.svg#still">
  <img src="./assets/stack-atlas.svg" width="896" alt="Three project workflows. SurakshaAI turns incident feeds into a Leaflet risk map. GridShare forecasts sunlight using a random forest. DepthWizard converts image features into a height field for Three.js.">
</picture>

<details>
<summary>Browse the full toolkit</summary>

| Area | Tools |
| --- | --- |
| Languages | Python, Java, JavaScript, TypeScript, SQL, PHP, C++ |
| Applications and APIs | React, Next.js, Tailwind CSS, EJS, Node.js, Express, FastAPI, Spring Boot, Socket.IO, WebSockets |
| Storage and spatial data | MySQL, PostgreSQL, PostGIS, Redis, GeoJSON, OpenStreetMap, Valhalla |
| Maps and visualization | Leaflet, Mapbox, MapLibre GL, Chart.js, Three.js |
| Models and evaluation | scikit-learn, Prophet, PyTorch, TensorFlow, OpenCV, pandas, NumPy, pytest |
| Documents and retrieval | Tesseract OCR, pdfplumber, Transformers, LangChain |

</details>

## Selected engineering work

### GridShare · 43.4% lower daytime solar forecast error

GridShare simulates homes with solar panels, batteries, and electric vehicles. To decide whether to store, trade, or export surplus power, the simulator needs an estimate of the sunlight available next.

I compared a random forest with a simple forecast that repeats the last sunlight reading. On the **held-out daytime data**, the model cut mean absolute error for the next 15 minutes from **41.66 to 23.58 W/m²**, a **43.4% reduction**. [Model evaluation](https://github.com/xnacro/GridShare/blob/prince/docs/model_training/README.md) · [Code](https://github.com/xnacro/GridShare)

### DepthWizard · Measuring height from one image

I froze the DINOv2 image encoder and fine-tuned a depth decoder to predict elevation in meters. I then used the calibrated height field to build a Three.js flythrough that lets someone inspect the terrain from a new angle.

Compared with LiDAR across **1,071 held-out GAMUS crops** covering **35.1 million reference pixels**, the median absolute error was **0.71 m**. The **4.47 m RMSE** shows how much larger errors matter alongside the median.

### RESQ · Linking 408,986 hazard cells to a road network

A flooded grid cell can contain a passable raised road. A moderate-risk cell can contain a damaged bridge. I worked on connecting the two scales. PostGIS links OpenStreetMap road segments to the cells they cross, and Valhalla uses segment costs when choosing a route.

The hazard layer covers **408,986 cells at 500 m resolution** across Assam and Meghalaya. Keeping the road graph separate makes it possible to update a segment’s routing cost as hazard evidence changes. [Grid-to-road design and code](https://github.com/xnacro/RESQ#why-both-a-grid-and-a-graph)

### UIDAI dashboard · Exploring roughly four million records

I aggregated enrolment and update records in SQL, normalized place names, and cached the results as JSON. The dashboard lets a reader move from a national trend to a district heatmap without repeating the full aggregation on each click. Isolation Forest flags unusual update patterns, while Prophet forecasts demand. [Dashboard and methodology](https://github.com/xnacro/UIDAI-Hackathon)

### MedNormAI · From scanned bills to structured clinical records

At HackMatrix 2.0, I co-built a five-stage pipeline for reports, discharge summaries, and itemized bills. It reads native PDF text or runs Tesseract on a scan, extracts clinical entities, maps them to standard codes, and exports FHIR R4 bundles. A rule-based fallback keeps extraction available when the model service is unavailable. [Project](https://github.com/xnacro/MednormAI) · [API and pipeline tests](https://github.com/xnacro/MednormAI/blob/master/backend/tests/test_api.py)

## Hackathon results and leadership

<picture>
  <source media="(max-width: 767px)" srcset="./assets/hackathon-results-mobile.svg">
  <img src="./assets/hackathon-results.svg" width="896" alt="2nd place at Cognithon, national finalist at India Innovates, semifinalist at Flipkart GRiD, and 2nd runner-up at Avinya.">
</picture>

I led the Cognithon team and presented SurakshaAI at the India Innovates national final. I’ve also mentored teams at two hackathons and helped organize InnovateX and the DPIIT Tejas India Hackathon.

## More from my repositories

- **TransitOps** brings bookings, vehicle maintenance, driver assignments, and trip expenses into one fleet workflow. [Project and demo](https://github.com/xnacro/TransitOps)
- **e-Academics** is my Java work on campus account access, with separate Spring Boot controllers, services, and repositories. [Java backend](https://github.com/xnacro/e-Academics/tree/main/server)
- **Tejas Hackathon** tracks eye closure and yawning across a time window to assess driver drowsiness. [Temporal scoring code](https://github.com/xnacro/Tejas-Hackathon/blob/main/ml/engine/temporal_analyzer.py)
- **Caralays** is my Node.js playground for authentication and real-time communication. I keep smaller algorithm exercises in my Java and Python repositories. [Caralays](https://github.com/xnacro/Caralays) · [Java](https://github.com/xnacro/Java-Playground) · [Python](https://github.com/xnacro/Python-Playground) · [All repositories](https://github.com/xnacro?tab=repositories)

## Contact

I’d be glad to discuss full-stack or applied ML roles, especially work involving maps, public data, or computer vision.

<p>
  <a href="mailto:businessofficialtech@gmail.com"><img src="./assets/email-prince.svg" width="170" height="46" alt="Email Prince"></a>
  <a href="https://linkedin.com/in/prince-tiwari-727375328"><img src="./assets/linkedin-prince.svg" width="170" height="46" alt="Connect with Prince on LinkedIn"></a>
</p>

[businessofficialtech@gmail.com](mailto:businessofficialtech@gmail.com) · [GitHub](https://github.com/xnacro) · [Instagram](https://instagram.com/am_princetiwari)
