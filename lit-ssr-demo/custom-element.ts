import { html, LitElement } from "lit";
import { PropertyValues } from "../../../home/codespace/.cache/deno/npm/registry.npmjs.org/@lit/reactive-element/2.1.2/development/reactive-element.js";

class CustomElement extends LitElement{
    @property({type: String})
    name?:string
    
    protected override render(): unknown {
      return html`<h1>
        Hello: ${name}
      </h1>`
    }
}

export default CustomElement;