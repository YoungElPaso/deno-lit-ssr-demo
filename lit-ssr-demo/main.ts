// Lit SSR demo from docs.
import { renderThunked, render } from "@lit-labs/ssr";
import {RenderResultReadable} from "@lit-labs/ssr/lib/render-result-readable.js";
import {html} from "lit";

import customElement from "./custom-element.ts";

const App = () => html`<h2>
  <custom-element name="barfoo"></custom-element> 
</h2>`

const ssrResult  = renderThunked(App());

// TODO: get a hello world example of nested components rendering to a string of expanded, rendered HTML...


// console.log( new RenderResultReadable(ssrResult));
console.log(ssrResult);


// Init boilderplate: 
// Learn more at https://docs.deno.com/runtime/manual/examples/module_metadata#concepts
// if (import.meta.main) {
  //   console.log("Add 2 + 3 =", add(2, 3));
  // }
  
  // export function add(a: number, b: number): number {
  //   return a + b;
  // }