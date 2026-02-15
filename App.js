// Create element using React.createElement
// React.createElement(tag, props, children)
const parent = React.createElement(
  "div",
  { id: "parent" },
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", { id: "heading" }, "Heading 1"),
    React.createElement("h2", { id: "heading" }, "Heading 2"),
  ]),
);

// Create root by asking document to hand over LIVE REFERENCE of root from DOM
const root = ReactDOM.createRoot(document.getElementById("root"));

// Clears the content of root and adds parent to it
root.render(parent);
