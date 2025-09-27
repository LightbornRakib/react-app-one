Create a README file to answer the following question-

1.
What is JSX, and why is it used?

JSX is a syntax extension for JavaScript that allows you to write HTML-like code in your JavaScript files. It is used to describe the structure of a user interface in React. JSX makes it easier to write and reason about the UI code, as it allows you to write the HTML and JavaScript in the same file.

2. What is the difference between State and Props?
State and Props are both used to pass data between components in React, but they have different purposes.


3. What is the useState hook, and how does it work?
The useState hook is a built-in React hook that allows you to add state to functional components. It works by returning an array with two elements: the current state value and a function to update that value. You can use the useState hook to manage local state within a component.

4. How can you share state between components in React?
There are several ways to share state between components in React:

Props drilling: Pass the state as props from a parent component to its child components.
Context API: Create a context object to store the shared state, and use the Context.Provider component to provide the state to its child components.
Redux: Use a state management library like Redux to store the shared state in a central store, and use actions to update the state.

5. How is event handling done in React?
Event handling in React is done by using event handlers. Event handlers are functions that are called when a specific event occurs, such as a click or a keypress. You can add event handlers to React components by using the onClick, onKeyPress, and other event handler props.
