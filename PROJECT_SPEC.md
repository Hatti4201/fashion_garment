# Fashion Garment Classification & Inspiration Web App

## 1. Project Summary

Build a lightweight, locally runnable, AI-powered web application that helps fashion designers upload, organize, search, filter, and annotate garment inspiration images.

The core workflow is:

```text
Upload Image
→ AI Classification
→ Store Image and Metadata
→ Browse Image Library
→ Search and Filter
→ Add Designer Annotations
```

This is a one-day proof-of-concept project. Prioritize a complete, reliable core workflow over production-scale infrastructure or visual complexity.

---

## 2. Primary User

Fashion designers who collect garment, retail, market, streetwear, and fashion inspiration images and need a fast way to organize and retrieve them later.

---

## 3. Product Goals

The application should allow a designer to:

1. Upload a garment or fashion inspiration image.
2. Automatically classify the image using a multimodal AI model.
3. Store both a natural-language description and structured fashion metadata.
4. Browse uploaded images in a visual grid.
5. Search images using natural-language keywords.
6. Filter images by fashion and contextual attributes.
7. Add personal tags, notes, and observations.
8. Search both AI-generated metadata and designer-created annotations.
9. Evaluate model quality against a labeled image test set.

---

## 4. Scope

### 4.1 Required Features

The proof of concept must include:

* Image upload
* AI-powered image classification
* Structured metadata validation
* Persistent storage
* Image library grid
* Full-text keyword search
* Dynamic filtering
* Designer annotations
* Unit testing
* Integration testing
* End-to-end testing
* Model evaluation script
* Labeled evaluation dataset
* README documentation
* Logical Git commit history

### 4.2 Explicitly Out of Scope

Do not implement unless all required functionality is already complete:

* User authentication
* Role-based access control
* Cloud deployment
* S3 or external object storage
* Elasticsearch
* Vector databases
* Real-time collaboration
* Image editing
* Image similarity search
* Advanced analytics
* Multi-tenant architecture
* Mobile application
* Complex design systems
* Internationalization

---

## 5. Recommended Technical Stack

Use the following stack unless a significant implementation issue requires changing it:

```text
Framework: Next.js with TypeScript
Frontend: React
Styling: Tailwind CSS
Database: SQLite
ORM: Prisma
AI Model: OpenAI multimodal model
Validation: Zod
Testing:
- Vitest for unit tests
- Supertest or route-level tests for integration tests
- Playwright for end-to-end tests
```

Alternative:

```text
Frontend: React + Vite
Backend: Express + TypeScript
Database: SQLite + Prisma
```

Prefer Next.js because it reduces setup and keeps the proof of concept in one application.

---

## 6. Repository Structure

The repository must follow this high-level structure:

```text
fashion-inspiration-app/
├── app/
│   ├── application source
│   ├── API routes
│   ├── UI components
│   ├── database logic
│   └── AI classification logic
├── eval/
│   ├── images/
│   ├── labels.json
│   ├── predictions.json
│   ├── evaluate.ts
│   └── results.json
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── public/
│   └── uploads/
├── .env.example
├── README.md
├── PROJECT_SPEC.md
└── package.json
```

The exact internal folder structure may vary, but `/app`, `/eval`, `/tests`, and `README.md` must exist.

---

## 7. Core Data Model

Each uploaded image must store the following information.

### 7.1 Image Record

```ts
type GarmentImage = {
  id: string;
  imagePath: string;
  originalFilename: string;

  description: string;

  garmentTypes: string[];
  styles: string[];
  materials: string[];
  colors: string[];
  patterns: string[];
  seasons: string[];
  occasions: string[];
  consumerProfiles: string[];
  trendNotes: string[];

  continent?: string;
  country?: string;
  city?: string;
  locationContext?: string;

  designer?: string;
  capturedAt?: Date;

  designerTags: string[];
  designerNotes?: string;
  designerObservations?: string;

  aiRawOutput?: string;
  aiModel?: string;
  classificationStatus: "pending" | "completed" | "failed";
  classificationError?: string;

  createdAt: Date;
  updatedAt: Date;
};
```

### 7.2 Data Modeling Rules

* Multi-value fashion attributes must use arrays.
* AI-generated data and designer-generated data must remain separate.
* Location fields may be empty or `"unknown"`.
* Failed classification must not delete the uploaded image.
* Store the raw model response for debugging.
* Normalize metadata to lowercase when appropriate.
* Remove duplicate values inside arrays.
* Trim whitespace from all string values.

---

## 8. AI Classification

### 8.1 Input

The AI classifier receives:

* The uploaded image
* A structured system prompt
* A strict response schema

### 8.2 Required AI Output

```json
{
  "description": "A detailed natural-language description of the image.",
  "garmentTypes": ["jacket", "outerwear"],
  "styles": ["streetwear", "minimalist"],
  "materials": ["denim"],
  "colors": ["blue", "white"],
  "patterns": ["solid"],
  "seasons": ["fall", "spring"],
  "occasions": ["casual"],
  "consumerProfiles": ["young adult", "urban"],
  "trendNotes": ["oversized silhouette", "utility-inspired details"],
  "location": {
    "continent": "unknown",
    "country": "unknown",
    "city": "unknown",
    "context": "street"
  }
}
```

### 8.3 AI Output Requirements

* Use structured JSON output.
* Validate output with Zod before saving.
* Missing optional fields should default safely.
* Invalid model output should return a controlled application error.
* The parser must tolerate:

  * missing arrays
  * null values
  * extra fields
  * singular strings where arrays are expected
  * Markdown code fences around JSON
* Do not trust location inference as ground truth.
* Do not fabricate a city or country when visual evidence is insufficient.
* Prefer `"unknown"` over unsupported guesses.

### 8.4 Classification Error Handling

If classification fails:

* Keep the uploaded image.
* Set `classificationStatus` to `"failed"`.
* Store an error message.
* Display a retry option in the UI.
* Do not crash the page or API route.

---

## 9. Image Upload

### 9.1 Requirements

Users must be able to:

* Select an image from their device.
* Preview the image before submission.
* Optionally provide:

  * designer name
  * capture date
  * continent
  * country
  * city
* Upload the image.
* See loading progress or a classification state.

### 9.2 Accepted Formats

Support:

```text
.jpg
.jpeg
.png
.webp
```

### 9.3 Validation

* Reject unsupported file types.
* Apply a reasonable file-size limit, such as 10 MB.
* Sanitize filenames.
* Generate a unique stored filename.
* Prevent path traversal.
* Display readable validation errors.

### 9.4 Storage

For the proof of concept:

* Store images locally.
* Store image metadata in SQLite.
* Document that local storage is not suitable for horizontally scaled production deployment.

---

## 10. Image Library

### 10.1 Grid View

Display uploaded images in a responsive visual grid.

Each card should show:

* Image thumbnail
* Primary garment type
* Primary style
* Main colors
* Location summary
* Capture date or upload date
* Classification state

### 10.2 Image Detail View

Clicking an image should open a detail page, modal, or drawer containing:

* Full image
* AI-generated description
* AI-generated fashion attributes
* Location and time metadata
* Designer annotations
* Edit controls for designer annotations
* Classification status
* Retry control when classification failed

### 10.3 Visual Distinction

AI-generated metadata and designer-created annotations must have visibly separate sections.

Example:

```text
AI Analysis
- Garment type
- Style
- Material
- Colors
- Trend notes

Designer Annotations
- Tags
- Notes
- Observations
```

---

## 11. Search

### 11.1 Searchable Fields

Search must include:

* AI description
* Garment types
* Styles
* Materials
* Colors
* Patterns
* Seasons
* Occasions
* Consumer profiles
* Trend notes
* Location fields
* Designer name
* Designer tags
* Designer notes
* Designer observations

### 11.2 Search Behavior

Support queries such as:

```text
embroidered neckline
artisan market
oversized denim
Tokyo streetwear
summer linen
```

For the proof of concept, keyword-based full-text search is acceptable.

Semantic embeddings are not required.

### 11.3 Search Rules

* Search should be case-insensitive.
* Multiple words should be supported.
* Empty search should return all records that satisfy active filters.
* Search should work together with filters.
* Designer annotations must be searchable.

---

## 12. Dynamic Filtering

### 12.1 Fashion Filters

Support filtering by:

* Garment type
* Style
* Material
* Color palette
* Pattern
* Season
* Occasion
* Consumer profile
* Trend notes

### 12.2 Contextual Filters

Support filtering by:

* Continent
* Country
* City
* Year
* Month
* Season
* Designer

### 12.3 Dynamic Filter Requirement

Filter values must be derived from stored data.

Do not hardcode all available values in the UI.

Example:

If the database contains only:

```text
materials:
- denim
- leather
- cotton
```

Then only those values should appear as material filters.

### 12.4 Filter Logic

* Filters across different categories use `AND`.
* Multiple selected values within the same category may use `OR`.
* Search and filters must work together.
* Include a clear-all-filters action.
* Selected filters must remain visible to the user.
* Unknown or empty values should not appear as filter choices.

Example:

```text
style = streetwear
AND
country = Japan
AND
year = 2026
```

---

## 13. Designer Annotations

Users must be able to add and edit:

* Tags
* Notes
* Observations

### 13.1 Annotation Rules

* Designer annotations must be stored separately from AI output.
* Editing annotations must not overwrite AI metadata.
* Tags should support multiple values.
* Annotations should be searchable.
* The UI must label them as user-created or designer-created.
* Empty annotations should be allowed.

---

## 14. API Requirements

The application should expose equivalent endpoints or route handlers.

```text
POST   /api/images
GET    /api/images
GET    /api/images/:id
PATCH  /api/images/:id/annotations
POST   /api/images/:id/reclassify
GET    /api/filters
```

### 14.1 POST `/api/images`

Responsibilities:

* Validate image
* Store image locally
* Create pending database record
* Call AI classifier
* Validate classifier output
* Persist structured metadata
* Return the completed image record

### 14.2 GET `/api/images`

Support query parameters such as:

```text
search
garmentType
style
material
color
pattern
occasion
consumerProfile
continent
country
city
year
month
season
designer
```

### 14.3 GET `/api/filters`

Return dynamic distinct values generated from current database records.

---

## 15. Model Evaluation

### 15.1 Evaluation Dataset

Prepare a test set of at least 50 garment or street-fashion images.

Preferred size:

```text
Minimum: 50
Target: 50–75
Maximum for this proof of concept: 100
```

Images may come from:

* Pexels
* Unsplash
* DeepFashion
* Fashion-MNIST is not sufficient for contextual evaluation
* Another openly licensed fashion dataset

Document the source and licensing considerations.

### 15.2 Manual Labels

Create expected labels for at least:

* Garment type
* Style
* Material
* Occasion
* Location context

Example:

```json
{
  "imageId": "001",
  "filename": "001.jpg",
  "expected": {
    "garmentTypes": ["jacket"],
    "styles": ["streetwear"],
    "materials": ["denim"],
    "occasions": ["casual"],
    "locationContext": ["street"]
  }
}
```

### 15.3 Evaluation Script

The evaluation script must:

1. Load the labeled dataset.
2. Run or load model predictions.
3. Normalize expected and predicted values.
4. Compare predictions against expected labels.
5. Calculate per-attribute metrics.
6. Save machine-readable results.
7. Print a readable summary.

### 15.4 Metrics

At minimum, report per-attribute accuracy.

For multi-label fields, prefer:

* Precision
* Recall
* F1 score
* Exact match rate

If only one primary label is manually assigned, simple accuracy is acceptable, but the limitation must be documented.

### 15.5 Evaluation Output

Example:

```json
{
  "garmentType": {
    "accuracy": 0.84
  },
  "style": {
    "accuracy": 0.68
  },
  "material": {
    "accuracy": 0.52
  },
  "occasion": {
    "accuracy": 0.72
  },
  "locationContext": {
    "accuracy": 0.46
  }
}
```

### 15.6 Evaluation Discussion

README must briefly explain:

* Where the model performs well
* Where the model struggles
* Why material recognition is difficult
* Why style classification is subjective
* Why location inference is unreliable
* How prompt quality affects consistency
* How evaluation could be improved with more time

Do not invent evaluation results. Only report metrics produced by actual predictions.

---

## 16. Testing Requirements

### 16.1 Unit Test

Test parsing AI model output into validated structured attributes.

Required cases:

* Valid JSON output
* JSON wrapped in Markdown code fences
* Missing optional fields
* Singular string converted to array
* Null values normalized
* Duplicate array values removed
* Invalid JSON rejected
* Missing required description handled

### 16.2 Integration Test

Test search and filtering against seeded database records.

Required scenarios:

* Filter by country
* Filter by city
* Filter by year
* Filter by month
* Combine location and time filters
* Combine search and filters
* Verify dynamic filter values
* Verify records outside the criteria are excluded

### 16.3 End-to-End Test

Implement at least one E2E test covering:

```text
Open application
→ Upload image
→ Mock AI classification response
→ Confirm image appears in library
→ Apply a filter
→ Confirm uploaded image remains visible
→ Open image
→ Add designer annotation
→ Search for annotation
→ Confirm image is returned
```

Do not call the real AI provider during automated tests.

Mock the AI classification response.

---

## 17. User Experience Requirements

The application should be functional and visually clear, but does not need production-level design polish.

Required states:

* Empty library
* Uploading
* Classifying
* Classification completed
* Classification failed
* Search with no results
* Filters with no results
* Annotation save success
* Annotation save failure

Required UI elements:

* Search bar
* Upload button
* Filter panel
* Active filter indicators
* Clear filters control
* Image grid
* Image detail view
* AI metadata section
* Designer annotation section

---

## 18. Security and Reliability Requirements

For the proof of concept:

* Validate uploaded file type.
* Validate uploaded file size.
* Sanitize stored filenames.
* Do not expose API keys to the browser.
* Keep secrets in environment variables.
* Include `.env.example`.
* Validate all external AI output.
* Handle AI provider failures gracefully.
* Do not commit uploaded test images without verifying licensing.
* Do not commit `.env`.
* Do not use unsanitized user input to construct file paths.

---

## 19. README Requirements

The README must include:

### 19.1 Project Overview

Explain:

* What the application does
* Who it is for
* The main workflow

### 19.2 Setup Instructions

Include exact commands:

```bash
npm install
cp .env.example .env
npx prisma migrate dev
npm run dev
```

Include any required AI API key.

### 19.3 Architecture

Explain:

* Frontend and backend structure
* Database choice
* Image storage approach
* AI classification flow
* Search implementation
* Filter implementation
* Validation strategy
* Testing approach

### 19.4 Key Trade-offs

Document:

* SQLite instead of a production database
* Local image storage instead of S3
* Keyword search instead of vector search
* No authentication
* Mocked AI in automated tests
* User-provided location preferred over AI location guesses
* Timeboxed UI design

### 19.5 Evaluation Summary

Include:

* Dataset source
* Number of images
* Attributes evaluated
* Metrics
* Observed strengths
* Observed weaknesses
* Improvement ideas

### 19.6 Limitations

Be honest about incomplete or simplified areas.

### 19.7 Future Improvements

Possible future improvements:

* Semantic search with embeddings
* Image similarity search
* Cloud object storage
* Background classification jobs
* Authentication
* Shared collections
* Batch upload
* Human correction of AI attributes
* Confidence scoring
* Controlled fashion taxonomy
* Better evaluation labels
* Production deployment

---

## 20. Acceptance Criteria

The project is complete when all of the following are true.

### Core Workflow

* A user can upload a supported image.
* The image is stored locally.
* The AI classifier produces a description and structured attributes.
* Model output is validated before database insertion.
* The uploaded image appears in the library.
* The user can open the image detail view.
* The user can add and edit annotations.

### Search and Filtering

* Search finds matches in AI-generated content.
* Search finds matches in designer annotations.
* Location filters work.
* Time filters work.
* Multiple filters work together.
* Filter choices are generated from current data.
* Active filters can be cleared.

### Reliability

* Invalid uploads show readable errors.
* AI classification failure does not delete the image.
* A failed image can be retried.
* Missing metadata does not crash the UI.

### Testing

* Parser unit tests pass.
* Location and time integration tests pass.
* Upload/classify/filter E2E test passes.
* AI calls are mocked in automated tests.

### Evaluation

* At least 50 labeled images are included or clearly referenced.
* An evaluation script exists.
* Per-attribute metrics are generated.
* Results are summarized honestly in README.

### Documentation

* README contains setup instructions.
* `.env.example` exists.
* Architecture and trade-offs are documented.
* Limitations are documented.
* Repository follows the requested high-level structure.

---

## 21. Implementation Priorities

Implement in this order:

### Priority 1: Foundation

* Initialize project
* Configure TypeScript
* Configure Prisma and SQLite
* Define schema
* Add seed data
* Create environment configuration

### Priority 2: AI Classification

* Build classifier interface
* Define schema
* Implement parser and normalization
* Implement provider adapter
* Add parser unit tests

### Priority 3: Upload Workflow

* Upload API
* Local image storage
* Classification execution
* Database persistence
* Error state and retry

### Priority 4: Library UI

* Image grid
* Image card
* Detail view
* Loading and empty states

### Priority 5: Search and Filters

* Search query
* Database filtering
* Dynamic filter endpoint
* Filter UI
* Search/filter integration tests

### Priority 6: Annotations

* Annotation editor
* Annotation update API
* Search annotation fields

### Priority 7: End-to-End Testing

* Mock classification provider
* Upload, classify, filter, annotate, and search flow

### Priority 8: Evaluation

* Collect images
* Create labels
* Run predictions
* Calculate metrics
* Save results

### Priority 9: Documentation

* Complete README
* Document limitations
* Verify local setup from a clean environment

---

## 22. Git Commit Plan

Commit work in logical increments.

Recommended commit history:

```text
chore: initialize Next.js application
chore: configure Prisma and SQLite
feat: define garment image data model
feat: add structured AI classification schema
test: add classifier output parser tests
feat: implement local image upload
feat: integrate multimodal garment classification
feat: persist image metadata and classification state
feat: add image library grid and detail view
feat: add keyword search
feat: add dynamic fashion filters
feat: add location and time filters
test: add search and filter integration tests
feat: add designer annotations
test: add upload and classification e2e test
feat: add model evaluation pipeline
docs: add setup architecture and evaluation summary
```

Do not make one large final commit containing the entire project.

---

## 23. Coding Standards

* Use TypeScript strict mode.
* Avoid `any` unless unavoidable and documented.
* Keep AI provider logic behind an interface.
* Keep database queries outside UI components.
* Keep parsing and normalization logic in pure functions.
* Prefer small reusable components.
* Add comments only where the reasoning is not obvious.
* Use meaningful names.
* Return structured API errors.
* Avoid premature abstraction.
* Do not add dependencies without a clear need.
* Run formatting, linting, tests, and build before completion.

---

## 24. Definition of Done

Before declaring the project finished, run:

```bash
npm run lint
npm run test
npm run test:e2e
npm run build
```

Also verify manually:

```text
Upload a real image
Confirm classification
Confirm database persistence
Search by description
Filter by location
Filter by year
Add a designer tag
Search by designer tag
Restart the application
Confirm data remains available
```

The agent must not claim completion if any required check is failing. Any incomplete requirement must be listed explicitly in README under limitations.
