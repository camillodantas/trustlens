// Check one claim offline against the curated registry.
// Run from the repository root: node examples/check-claim.js "your claim"
const analyzer = require("../analyzer.js");
const registry = require("../site/records.json");

const claim = process.argv[2] || "O prazo máximo do Leve Leite é 75 dias";
const result = analyzer.analyze(claim, registry.records);
console.log("Claim:", claim);
console.log("State:", result.state);
console.log("Reason:", result.reason);
