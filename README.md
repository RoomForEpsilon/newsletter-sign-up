# Frontend Mentor - Newsletter sign-up form with success message solution

This is a solution to the [Newsletter sign-up form with success message challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/newsletter-signup-form-with-success-message-3FC1AZbNrv). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- Add their email and submit the form
- See a success message with their email after successfully submitting the form
- See form validation messages if:
  - The field is left empty
  - The email address is not formatted correctly
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![](./assets/images/screenshot.png)

### Links

- Solution URL: [GitHub](https://github.com/RoomForEpsilon/newsletter-sign-up)
- Live Site URL: [Live site](https://roomforepsilon.github.io/newsletter-sign-up/)

## My process

### Built with

- Semantic HTML5 markup
- Sass
- Flexbox
- Mobile-first workflow

### What I learned

I learned about validating user input, event listeners, and I improved my understanding of fitting images in their containers.  

For validating user input, I used the validity property to check whether the input into a form was a valid email address.  

For event listeners, I learned that it's better to use only one event listener event to respond to an event instead of more, because the way one responds can affect the others.  For example, if the first one uses .preventDefault(), the response might stop propagating through to the other event listeners.  The easy fix I made was just to put the code in named functions and run those functions sequentially in one event listener.

For fitting images in their containers, I used a picture element, and within sat an image element.  In my stylesheets, I changed the width and height of the picture element, and added object-fit to it, but the image didn't change like I expected.  Once I targeted the img in the picture, the image started behaving as I expected.

For this project, I also created an API that stores the emails in a database.

### Continued development

I'm going to try to create an api that accepts the information from the form and inputs it into a database.

### Useful resources

- [Focusing on Focus Styles](https://css-tricks.com/focusing-on-focus-styles/) - This helped me undestand the wider range of tools that people use to brows the internet, and how to create websites to accomodate all those people.  It was interesting.
- [Focus Management and Inert](https://css-tricks.com/focus-management-and-inert/) - This article discussed focus management.  I haven't got to the inert part.  The article is long, and the contents didn't make much sense to me until I started trying to implement focus myself.

**Note: Delete this note and replace the list above with resources that helped you during the challenge. These could come in handy for anyone viewing your solution or for yourself when you look back on this project in the future.**

### AI Collaboration

Describe how you used AI tools (if any) during this project. This helps demonstrate your ability to work effectively with AI assistants.

- What tools did you use (e.g., ChatGPT, Claude, GitHub Copilot)?
- How did you use them (e.g., debugging, generating boilerplate, brainstorming solutions)?
- What worked well? What didn't?

**Note: Delete this note and the content above if you didn't use AI, or replace with your own experience.**

## Author

- Website - [Add your name here](https://www.your-site.com)
- Frontend Mentor - [@yourusername](https://www.frontendmentor.io/profile/yourusername)
- Twitter - [@yourusername](https://www.twitter.com/yourusername)

**Note: Delete this note and add/remove/edit lines above based on what links you'd like to share.**

## Acknowledgments

This is where you can give a hat tip to anyone who helped you out on this project. Perhaps you worked in a team or got some inspiration from someone else's solution. This is the perfect place to give them some credit.

**Note: Delete this note and edit this section's content as necessary. If you completed this challenge by yourself, feel free to delete this section entirely.**

Answer what did you do, and what do you need to do.