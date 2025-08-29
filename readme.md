## Q&A:
1. What is the difference between **getElementById, getElementsByClassName, and querySelector / querySelectorAll**?
Answer:- The difference -

getElementById:- getElementById is used to select an element by its id attribute. The id must be unique in the page.

getElementsByClassName:- for groups of element by class.Can Select multiple elements at once.

querySelector:- the first matching element or null.

querySelectorAll:- a static NodeList of all matches.

2. How do you **create and insert a new element into the DOM**?
Answer:- creating new html elements--
<div id="div1">
   <p id="p1">This is a paragraph.</p>
   <p id="p2">This is another paragraph.</p> 
</div>
<script>
  const para = document.createElement("p");
  const node = document.createTextNode("this is new");
  para.appendChild(node);
  const element = document.getElementById("div1");
  element.appendChild(para);
</script>

3. What is **Event Bubbling** and how does it work?
Answer:- Event Bubbling-
        event bubbling is a type of event propagation in the DOM where an event starts from the deepest target element(the element that triggered the event) and then bubbles up through its ancestors all the way to the <html> element document, unless it's stopped explicitly.
        it work----
        document -> body -> html
        child -> parent -> grandparent ->... -> document

4. What is **Event Delegation** in JavaScript? Why is it useful?
Answer:- Event Delegation-
         event delegation is a pattern where attach one listener on a common ancestor and handle events for its child elements.
         useful--
         1.less memory usage
         2.less CPU usage
         3.less code
         4.less complexity
         5.less lines of code

5. What is the difference between **preventDefault() and stopPropagation()** methods?
Answer:- preventDefault():-
         this method prevents the browser's default action associated with a specific event. allows the event to continue its propagation through the DOM hierarchy, but the default browser behavior for that event is suppressed.
         stopPropagation():-
         This method prevents the event from propagating further through the DOM hierarchy. It prevents the event from being handled by any parent elements or event listeners.


