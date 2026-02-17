import fs from "fs/promises";
import { RULES } from "./rules.js";

export class Parser {
  constructor(final) {
    this.finalResult = final;
  }

  parseInline(text) {
    let html = text;

    // Tüm kuralları sırayla metne uygula
    for (let key in RULES) {
      const ruleObj = RULES[key];

      // Just inline
      if (ruleObj.template) {
        html = html.replace(ruleObj.rule, ruleObj.template);
      }
    }
    return html;
  }

  main(src) {
    let tok;
    let final = [];
    const lines = src.trim().split("\n");

    for (let el of lines) {
      if ((tok = RULES.heading.rule.exec(el))) {
        let level = tok[1].length;
        let result = this.parseInline(tok[2]);
        let heading = `<h${level}>${result}</h${level}>`;
        final.push(heading);
      } else {
        let result = this.parseInline(el);
        final.push(result);
      }
    }

    this.finalResult = final;
    return final;
  }

  async generateHTML() {
    if (this.finalResult && this.finalResult.length > 0) {
      try {
        // Tüm HTML parçalarını birleştiriyoruz (aralarına satır sonu ekleyerek)
        const fullContent = this.finalResult.join("\n");
        await fs.writeFile("index.html", fullContent);
        console.log("File saved!");
      } catch (err) {
        console.error(err);
      }
    }
  }
}

