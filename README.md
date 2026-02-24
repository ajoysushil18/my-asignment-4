# Job Application Tracker

## 1. Difference between getElementById, getElementsByClassName, querySelector

getElementById selects one element using id.
getElementsByClassName selects multiple elements using class name.
querySelector selects first matching element.
querySelectorAll selects all matching elements.

## 2. Create and Insert Element into DOM

We use document.createElement() to create element.
Then use appendChild() or append() to insert into DOM.

## 3. Event Bubbling

Event bubbling means when an event happens on a child element,
it also moves upward to parent elements.

## 4. Event Delegation

Event delegation means adding event listener to parent
and handling child events using event.target.
It is useful for dynamic elements.

## 5. preventDefault vs stopPropagation

preventDefault stops default browser behavior.
stopPropagation stops event from bubbling to parent.