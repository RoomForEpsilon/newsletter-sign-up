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
  - [Acknowledgments](#acknolwedgements)
- [Author](#author)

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

![Screenshot of webpage](./assets/images/screenshot.png)

### Links

- Solution URL: [GitHub](https://github.com/RoomForEpsilon/newsletter-sign-up)
- Live Site URL: [Live site](https://roomforepsilon.github.io/newsletter-sign-up/)

## My process

### Built with

- Semantic HTML5 markup
- Sass
- Flexbox
- Mobile-first workflow
- JavaScript

Self-Imposed Backend API

- Fetch API
- C#
- ASP.NET Core Minimal APIs
- ADO.NET
- SQLite

### What I learned

I learned about validating user input and using event listeners, and I improved my understanding of fitting images in their containers.  

To validate user input, I used the validity property to check whether the user entered a valid email address.  

For event listeners, I found it easier to manage my event-handling logic by organizing it into named functions, and calling those functions from a single event listener.

To fit images in their containers, I used a picture element containing an img element.  In my stylesheets, I changed the width and height of the picture element and added object-fit to it, but the image didn't change as I expected.  Once I targeted the img in the picture, the image started behaving as I expected.

### Continued development

I'm going to try to create an API that accepts the information from the form and inputs it into a database.

Update: I just finished writing the backend API.  I wrote it using Minimal APIs.  I used SQLite for the database and ADO.NET for the database commands.  

I thought Minimal APIs were a good choice for the project because it was so simple.  It only needed a POST request to send the email address and a GET request to retrieve all the email addresses, although the newsletter sign-up form doesn't use the GET request.  My friend likes using MVC, but I think that overcomplicated this project.  Since he's into using MVC, I tried starting with that, but I stopped because it was too confusing for me.  I think I'll need to work on a project where using MVC would be more beneficial than Minimal APIs, and then I'll be forced to use it and get the hang of it.

I chose SQLite because I'd learned about it on another website, which I'll link to in the Useful resources section.  I also used a good book called Using SQLite for this project.  There's a link to it in the Useful resources section as well. 

I chose to use ADO.NET for this project simply because you have to write SQL.  LINQ and Dapper provide additional abstractions.  I think I'll continue to do that while I'm in my learning phase, but I'll want to switch to using EF Core if I'm working on a professional project.



### Useful resources

- [Focusing on Focus Styles](https://css-tricks.com/focusing-on-focus-styles/) - This helped me understand the wide range of tools that people use to browse the internet and how to create websites to accommodate all those people.  It was interesting.
- [Focus Management and Inert](https://css-tricks.com/focus-management-and-inert/) - This article discussed focus management.  I haven't gotten to the section about inert yet.  The article is long, and the contents didn't make much sense to me until I started trying to implement focus myself.

- [The C# Academy](https://thecsharpacademy.com)  A website that teaches you backend development through hands-on projects.

- [Using SQLite](https://www.oreilly.com/library/view/using-sqlite/9781449394592/)  A good book that shows you how to use SQLite.  I read a few tutorials online, which helped.  But working through the first couple of chapters in the book helped me to put everything together.

- [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API) An article about the Fetch API, which I used to send the email to the API.

- [ADO.NET Information](https://learn.microsoft.com/en-us/dotnet/framework/data/adonet/) Microsoft's documentation and tutorials about ADO.NET.  I hadn't studied databases before I tried using ADO.NET, and it was confusing.  Looking back, I probably could have asked the AI more questions.  I don't think it's great for absolute beginners, but it's good once you've got some experience under your belt.

### AI Collaboration

I used ChatGPT for spelling and asked it questions when I got stuck.  I had it write the part of the API that added CORS to my project because I didn't want to deal with that for this project.  I felt that was a good use of AI because I was focused on learning how to store information in a database and retrieve it. That other stuff is the next rung of the ladder, and I'll get to that later.

### Acknolwedgements

The user Black Cat inspired me to put a box shadow around the submit button when it is active.  It's a really nice touch!

## Author

- Frontend Mentor - [@RoomForEpsilon](https://www.frontendmentor.io/profile/RoomForEpsilon)
 