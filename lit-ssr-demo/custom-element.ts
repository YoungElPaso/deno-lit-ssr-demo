import { html, LitElement } from "lit";

export class CustomElement extends LitElement{
    static override properties = {
      name: {type: String}
    };  
  
    render() {
      return html`<h1>
        Hello from SSR: ${this.name}
      </h1>:
      <slot></slot>`
    }
}

customElements.define('custom-element', CustomElement);


// export default CustomElement;