# Begin

This is where you'll write your best-practice-first implementation of the refactoring to 4 tiers exercise to the High School Domain. You can [see the assignment page for more details](https://www.essentialist.dev/products/the-software-essentialist/categories/2155097981/posts/2176565064).

## Getting Started

1. Clone this repository.
2. Open the solution in your preferred IDE.
3. Install the dependencies
   1. `npm install`
4. Run the application
   1. `npm start:dev`
5. You can access the application at `http://localhost:3000`
6. You can interact with the API through any API client like Postman, Insomnia or your CLI.

## Database Schema

The database schema is as follows:

![Relational Database Diagram](dbdiagram.png)

## Generating tests for features

- Create a `.feature` file first.
- Then run a similar line in the terminal like this one to generate your test file w/ your prefilled scenarios:

```node node_modules/@amiceli/vitest-cucumber/dist/cli-generate.mjs --feature tests/features/create-classroom.feature --spec tests/e2e/createClassroom.test.ts

```

```
npx @amiceli/vitest-cucumber --feature tests/features/create-classroom.feature --spec tests/e2e/createClassroom.test.ts
```
