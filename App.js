// now we want nested elements to be created 
{/* <div id= "parent">
    <div id="child">
        <h1>I'm using H1 Tag</h1>
    </div>
</div> */}
const h1 = React.createElement("h1", {id: "header", key: 'h1'}, "I'm an h1 tag.");
const h2 = React.createElement("h2", {id: "header1", key: 'h2'}, "I'm an h2 tag.");
// const child = React.createElement("div", {id: "child"}, h1);  //when we have single h1 
const child1 = React.createElement("div", {id: "child1"}, [h1, h2]); // when we have two siblings
const child2 = React.createElement("div", {id: "child2"}, [h1, h2]); // when we have two siblings
const parent = React.createElement("div", {id: "parent"}, [child1, child2]);

// When we create element then its basically creating an react object.
//When we inside the render then we convert the object into html.


// const heading = React.createElement("h1", {id: "heading"}, "Hello World using React");
const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(parent);