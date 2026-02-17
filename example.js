import { Parser } from "./main.js";

let parser = new Parser();

let src = `
# *hello* *world* \`im joe\`
*hello # guys *
*hi \`dude\`*
## sup n
**hey**
\`wassup\`

`;

parser.main(src);
parser.generateHTML();
