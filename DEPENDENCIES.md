What is semantic versioning?

ANS: Semantic Versioning means using a version number in this format:
semantic version consist of three parts MAJOR ,MINOR , PATCH
e.g: 4.7.9
MAJOR: 4 (There is a big change of our app like )
MINOR: 7 (Some one add new features in our app)
PATCH: 9 (bug fixes in our app)
------------------------------------------------------------------
What does ^ mean in version numbers?

ANS: 
In version numbers, the caret (^) symbol is used to specify a range of versions that are compatible with a particular package or dependency.
--------------------------------------------------------------------------------------
What's the difference between dependencies and devDependencies?
ANS:
----------------------------------------
dependencies:
1: These packages are needed for your project to run.

2: They are required in production.

Example: express, mongoose, react (for real apps)

devDependencies:
----------------------------------------------------------
1:These packages are needed only during development, not in production.

2:They are NOT required for the app to run.

Example: nodemon, ESLint, Jest, TypeScript

