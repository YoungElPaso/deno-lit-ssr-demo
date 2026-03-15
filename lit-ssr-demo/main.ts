// Lit SSR demo from docs.
import { renderThunked, render } from "@lit-labs/ssr";
import {RenderResultReadable} from "@lit-labs/ssr/lib/render-result-readable.js";
import {html} from "lit";

import "./custom-element.ts";

//get a hello world example of nested components rendering to a string of expanded, rendered HTML...DONE
const App = () => html`<html><h2> It was always working but no content...
  <custom-element name="barfoo">
    <custom-element name="foonbar">
    barf</custom-element>
  </custom-element> 
</h2></html>`

let ssrResult  = renderThunked(App());


// TODO: will need to include shadowDom shim for non-declarative shadowdom.



// console.log( new RenderResultReadable(ssrResult));


// TODO: load HTML fragment w/ custom-element included and render that - i.e. about.htm fragment for use as template. Where to include import? could use it here I guess in rendering function since it will be common to this app - i.e. custom-server-include or whatever.. Can it still be written in template so does nothing client side?
const testFrag = await Deno.readTextFile('./test.htm');
console.log(testFrag);

const fileTemp = `<h1>foo</h1> ${testFrag}`;

// ssrResult.push(html`<h2>asdf</h2>`);
ssrResult.push(fileTemp);
console.log(ssrResult);


Deno.serve((req) => {
  // const body = JSON.stringify({ message: "NOT FOUND" });
  let body = new RenderResultReadable(ssrResult);
  // body = "<html><h2>foo</h2></html>"
  return new Response(body, {
    status: 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
    },
  });
});


// Init boilderplate: 
// Learn more at https://docs.deno.com/runtime/manual/examples/module_metadata#concepts
// if (import.meta.main) {
  //   console.log("Add 2 + 3 =", add(2, 3));
  // }
  
  // export function add(a: number, b: number): number {
  //   return a + b;
  // }