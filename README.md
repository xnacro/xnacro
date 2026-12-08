<picture>
  <source media="(max-width: 767px) and (prefers-reduced-motion: reduce)" srcset="./assets/builder-journey-mobile.svg#still">
  <source media="(max-width: 767px)" srcset="./assets/builder-journey-mobile.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/builder-journey.svg#still">
  <img src="./assets/builder-journey.svg" width="896" alt="Prince Tiwari’s builder pass and timeline. 2024: full-stack development. 2025: applied machine learning and hackathons. 2026: second at Cognithon, finalist at India Innovates, and semifinalist at Flipkart GRiD. Now: building SurakshaAI.">
</picture>

# Prince Tiwari

I’m a full-stack developer, founder of SurakshaAI, and a computer science undergraduate specializing in AI and machine learning. I build mapping tools for public safety and train models for forecasting and computer vision.

## Tech stack

<picture>
  <source media="(max-width: 767px) and (prefers-reduced-motion: reduce)" srcset="./assets/stack-ring-mobile.svg#still">
  <source media="(max-width: 767px)" srcset="./assets/stack-ring-mobile.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/stack-ring.svg#still">
  <img src="./assets/stack-ring.svg" width="896" alt="Six labeled technology groups orbit the portrait. Expand the directory below to read every tool at once.">
</picture>

<details>
<summary>View the full tech stack as text</summary>

| Area | Tools |
| --- | --- |
| Languages | Python, Java, JavaScript, TypeScript, SQL, PHP, C++ |
| Applications and APIs | React, Next.js, Tailwind CSS, EJS, Node.js, Express, FastAPI, Spring Boot, Socket.IO, WebSockets |
| Storage and spatial data | MySQL, PostgreSQL, PostGIS, Redis, GeoJSON, OpenStreetMap, Valhalla |
| Maps and visualization | Leaflet, Mapbox, MapLibre GL, Chart.js, Three.js |
| Models and evaluation | scikit-learn, Prophet, PyTorch, TensorFlow, OpenCV, pandas, NumPy, pytest |
| Documents and retrieval | Tesseract OCR, pdfplumber, Transformers, LangChain |

</details>

## Selected projects

<table>
<tr><td>
<picture>
  <source media="(max-width: 767px)" srcset="./assets/surakshaai-project-mobile.svg">
  <img src="./assets/surakshaai-project.svg" width="100%" alt="SurakshaAI. 260+ users in its first week. Illustration of a route crossing a risk grid.">
</picture>
<p>I designed the Dynamic Safety Index. Node.js filters duplicate incident reports into MySQL, and a Python service combines them with road, weather, and time-of-day data to score each map cell.</p>
<p>People can explore the risk map in Leaflet or start a Guardian Mode session. I filed a patent application for the underlying system.</p>
<p><a href="https://surakshaai.org/">Explore SurakshaAI</a></p>
</td></tr>
</table>

<table>
<tr><td>
<picture>
  <source media="(max-width: 767px)" srcset="./assets/gridshare-project-mobile.svg">
  <img src="./assets/gridshare-project.svg" width="100%" alt="GridShare. Daytime forecast error fell 43.4%. Mean absolute error was 41.66 W/m² for the last reading and 23.58 W/m² for the random forest.">
</picture>
<p>GridShare simulates whether a neighborhood should store, trade, or export surplus solar power. I compared a random forest that predicts sunlight 15 minutes ahead with a baseline that repeats the last reading.</p>
<p>The chart shows mean absolute error in W/m² on held-out daytime readings.</p>
<p><a href="https://github.com/xnacro/GridShare/blob/prince/docs/model_training/README.md">Read the evaluation</a> · <a href="https://github.com/xnacro/GridShare">Repository</a></p>
</td></tr>
</table>

<table>
<tr><td>
<picture>
  <source media="(max-width: 767px)" srcset="./assets/depthwizard-project-mobile.svg">
  <img src="./assets/depthwizard-project.svg" width="100%" alt="DepthWizard. Median absolute height error of 0.71 m. Illustration of a reconstructed elevation surface.">
</picture>
<p>I froze the DINOv2 image encoder, fine-tuned a DPT decoder to estimate elevation in meters, and built a Three.js flythrough of the resulting terrain.</p>
<p>I evaluated it against 35.1 million LiDAR reference pixels across 1,071 held-out GAMUS crops. Root mean square error was 4.47 m, reflecting the larger misses.</p>
</td></tr>
</table>

### Routing, analytics, and document processing

| Project | What I built |
| --- | --- |
| **[RESQ](https://github.com/xnacro/RESQ#why-both-a-grid-and-a-graph)** | A relief-routing engine covering **408,986 hazard cells** at 500 m resolution across Assam and Meghalaya. PostGIS links cells to individual road segments so Valhalla can distinguish a damaged bridge from a passable road nearby. |
| **[UIDAI dashboard](https://github.com/xnacro/UIDAI-Hackathon)** | District heatmaps and demand forecasts from **roughly four million enrolment and update records**. I normalized place names, aggregated the records in SQL, and cached the results as JSON so each click can reuse that work. |
| **[MedNormAI](https://github.com/xnacro/MednormAI)** | At HackMatrix 2.0, I co-built a **five-stage pipeline** that turns clinical PDFs and scans into coded FHIR R4 records. Tesseract handles scanned pages, and rule-based extraction keeps the pipeline usable when the model service is unavailable. [Pipeline tests](https://github.com/xnacro/MednormAI/blob/master/backend/tests/test_api.py) |

<details>
<summary>More repositories and language playgrounds</summary>

- [TransitOps](https://github.com/xnacro/TransitOps) manages fleet bookings, driver assignments, maintenance, and expenses.
- [e-Academics](https://github.com/xnacro/e-Academics/tree/main/server) handles campus account access with Java and Spring Boot.
- [Tejas Hackathon](https://github.com/xnacro/Tejas-Hackathon/blob/main/ml/engine/temporal_analyzer.py) uses eye closure and yawning over time to flag driver drowsiness.
- [Caralays](https://github.com/xnacro/Caralays) is my Node.js authentication playground. I keep algorithm exercises in [Java](https://github.com/xnacro/Java-Playground) and [Python](https://github.com/xnacro/Python-Playground).

</details>

## Hackathon results and leadership

<picture>
  <source media="(max-width: 767px)" srcset="./assets/hackathon-results-mobile.svg">
  <img src="./assets/hackathon-results.svg" width="896" alt="2nd place at Cognithon, national finalist at India Innovates, semifinalist at Flipkart GRiD, and 2nd runner-up at Avinya.">
</picture>

I led the Cognithon team and presented SurakshaAI at the India Innovates national final. I’ve also mentored teams at two hackathons and helped organize InnovateX and the DPIIT Tejas India Hackathon.

## Contact

I’d be glad to discuss full-stack or applied ML roles, especially work involving maps, public data, or computer vision.

<p>
  <a href="mailto:businessofficialtech@gmail.com"><img src="./assets/email-prince.svg" width="170" height="46" alt="Email Prince"></a>
  <a href="https://linkedin.com/in/prince-tiwari-727375328"><img src="./assets/linkedin-prince.svg" width="170" height="46" alt="Connect with Prince on LinkedIn"></a>
</p>

[businessofficialtech@gmail.com](mailto:businessofficialtech@gmail.com) · [GitHub](https://github.com/xnacro) · [Instagram](https://instagram.com/am_princetiwari)
