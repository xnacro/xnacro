<picture>
  <source media="(max-width: 767px) and (prefers-reduced-motion: reduce)" srcset="./assets/builder-journey-mobile.svg#still">
  <source media="(max-width: 767px)" srcset="./assets/builder-journey-mobile.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/builder-journey.svg#still">
  <img src="./assets/builder-journey.svg" width="896" alt="Prince Tiwari’s builder pass and timeline. 2024: full-stack development. 2025: applied machine learning and hackathons. 2026: second at Cognithon, finalist at India Innovates, and semifinalist at Flipkart GRiD. Now: building SurakshaAI.">
</picture>

# Prince Tiwari

Full-stack developer and founder of **SurakshaAI**.

## About me

I study computer science with a focus on AI and machine learning. My favorite part of full-stack work is being able to follow one question all the way from the data feed to the screen.

While building SurakshaAI, I had to decide what the map should show when three news outlets cover the same incident. Counting every headline could make a street look riskier simply because it got more coverage. I built a check for duplicate reports into the feed before those reports reach the map.

## Tech stack

<picture>
  <source media="(max-width: 767px) and (prefers-reduced-motion: reduce)" srcset="./assets/skill-circuit-mobile.svg#still">
  <source media="(max-width: 767px)" srcset="./assets/skill-circuit-mobile.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/skill-circuit.svg#still">
  <img src="./assets/skill-circuit.svg" width="896" alt="Four separate axes connect Prince’s portrait to languages, frontend, backend, and machine learning. The full skills list follows.">
</picture>

<details>
<summary>Full skills list</summary>

| Area | Skills |
| --- | --- |
| Languages | JavaScript (ES6+), Python, SQL, PHP, Java |
| Frontend | React, Next.js, HTML5, CSS3, Tailwind CSS, Chart.js, Three.js, responsive UI |
| Backend | Node.js, Express.js, FastAPI, Spring Boot, REST APIs, JWT auth, Socket.IO |
| Machine learning and data | scikit-learn, pandas, NumPy, Random Forest, Isolation Forest, Prophet, depth estimation (DINOv2), NLP / OCR |
| Databases | MySQL, PostgreSQL / PostGIS, MongoDB (familiar) |
| Geospatial | Leaflet.js, Mapbox, GeoJSON, OpenStreetMap, spatial grids, heatmaps |
| Engineering tools and practice | Git, GitHub, pytest, DSA, WebRTC (learning) |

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
  <source media="(max-width: 767px)" srcset="./assets/competition-results-mobile.svg">
  <img src="./assets/competition-results.svg" width="896" alt="2nd place at Cognithon, national finalist at India Innovates at Bharat Mandapam, New Delhi, semifinalist at Flipkart GRiD, and 2nd runner-up at Avinya.">
</picture>

I led the Cognithon team and presented SurakshaAI at the India Innovates 2026 national final at Bharat Mandapam, New Delhi. I’ve also mentored teams at two hackathons and helped organize InnovateX and the DPIIT Tejas India Hackathon.

## Contact

I’d be glad to discuss full-stack or applied ML roles, especially work involving maps, public data, or computer vision.

<p>
  <a href="mailto:businessofficialtech@gmail.com"><img src="./assets/contact-email.svg" width="112" height="44" alt="Email Prince at businessofficialtech@gmail.com"></a>
  <a href="https://linkedin.com/in/prince-tiwari-727375328"><img src="./assets/contact-linkedin.svg" width="112" height="44" alt="Connect on LinkedIn"></a>
  <a href="https://github.com/xnacro"><img src="./assets/contact-github.svg" width="112" height="44" alt="View GitHub profile"></a>
  <a href="https://instagram.com/am_princetiwari"><img src="./assets/contact-instagram.svg" width="112" height="44" alt="View Instagram profile"></a>
</p>
