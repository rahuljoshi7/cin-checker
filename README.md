# CIN Checker

**A web-based Corporate Identification Number (CIN) and Limited Liability Partnership Identification Number (LLPIN) format validation and decoding tool.**

CIN Checker helps users validate the format and structure of Indian company identifiers through a structured validation pipeline. It supports batch processing and provides readable validation results with decoded CIN information.

## Features

- Validate CIN and LLPIN formats.
- Process multiple identifiers in a single batch.
- Support up to 1,000 non-empty entries per batch.
- Normalize input by trimming whitespace and converting identifiers to uppercase.
- Detect CIN, LLPIN and unknown identifier types.
- Decode CIN components, including listing indicator, industry code, state code, incorporation year, company type and registration number.
- Display detailed validation errors and reference-data warnings.
- Preserve input order, duplicate entries and original line numbers.
- Responsive interface for desktop, tablet and mobile devices.

## Technology Stack

- React
- TypeScript
- Vite
- Tailwind CSS v4
- Lucide React
- Vitest
- JavaScript / ES Modules

## Validation Pipeline

1. Input normalization
2. Identifier type detection
3. CIN or LLPIN parsing
4. Format validation
5. CIN structural reference checks
6. CIN decoding
7. Validation result generation
8. Batch result aggregation

## Project Structure

```text
src/
├── app/
├── components/
│   ├── input/
│   ├── layout/
│   ├── results/
│   └── ui/
├── core/
│   ├── decoders/
│   ├── detection/
│   ├── errors/
│   ├── normalization/
│   ├── parsing/
│   ├── results/
│   └── validators/
├── reference-data/
├── services/
├── tests/
└── types/
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone <YOUR_REPOSITORY_URL>
```

Navigate into the project:

```bash
cd cin-checker
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed by Vite.

## Testing

Run the automated test suite:

```bash
npm run test
```

Create a production build:

```bash
npm run build
```

The current automated test suite contains 125 passing tests across 14 test files.

## Important Validation Limitations

- This application performs format and structural validation only.
- It does not connect to the Ministry of Corporate Affairs (MCA) registry.
- MCA registration status is not verified.
- Correctly formatted identifiers should not be interpreted as confirmed registered companies or LLPs.
- Reference datasets are incomplete and may produce warnings where official allocations have not been independently confirmed.
- LLPIN validation uses a provisional format pattern and is not represented as an authoritative MCA grammar.

## Batch Processing

The application accepts one identifier per line and processes entries independently.

Duplicate entries are retained, original line numbers are preserved, and processing is limited to the first 1,000 non-empty entries.

## License

This project was developed as a technical assignment. Add the applicable license before distributing it publicly.