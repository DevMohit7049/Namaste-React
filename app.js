

/* 
   <div id="parent"> 
     <div id="child">
        <h1>i am an h1 tag</h1>
        <h2>i am an h1 tag</h2>
     </div>

     <div id="child2">
        <h1>i am an h1 tag</h1>
        <h2>i am an h1 tag</h2>
     </div>
   </div>
 
   <div id="parent2"> 
     <div id="child-2-2">
        <h1>i am an h1 tag</h1>
        <h2>i am an h1 tag</h2>
     </div>

     <div id="child2-2">
        <h1>i am an h1 tag</h1>
        <h2>i am an h1 tag</h2>
     </div>
   </div>
*/

const heading = React.createElement(
    "h1", { id: 'heading' },
    "Hello World from react"
);

const parent = React.createElement(
    'div',
    { id: 'parent' },
    [
        React.createElement('div', { id: 'child' },
            [
                React.createElement('h1', {}, 'i am an h1 tag'),
                React.createElement('h1', {}, 'i am an h2 tag')]),

        React.createElement('div', { id: 'child' },
            [React.createElement('h1', {}, 'i am an h1 tag'),
            React.createElement('h1', {}, 'i am an h2 tag')])
    ]
);


const parent2 = React.createElement

// JSX //
// console.log(heading); //heading return object
const para = React.createElement('p', {}, "This is mohit learing something");
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(parent);

