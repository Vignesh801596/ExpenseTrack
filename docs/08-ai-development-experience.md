# 8. AI Development Experience – Code0

## 8.1 Introduction

Code0 was used as an AI-assisted development tool during work on ExpenseTrack. It supported the development workflow by helping with development-related instructions and coding activities. AI assistance was used as a support resource; decisions about the final project remained with the developer.

## 8.2 How Code0 Was Used

The development workflow involved giving Code0 instructions related to the project, reviewing the suggestions it produced, and deciding whether those suggestions were suitable for the existing codebase. AI-generated output was treated as a suggestion rather than automatically accepted as final code.

The developer needed to consider the existing folder structure, dependencies, configuration, and application requirements before applying any suggested change.

## 8.3 GitHub Repository Submission

Code0 was also used in the process of pushing the complete ExpenseTrack project to a GitHub repository. This made the project's source code available in a remote repository for storage, version control, and review.

The repository-publishing activity involved preparing the project for GitHub and pushing the project files to the repository. The developer remained responsible for checking the repository and confirming that the intended project files were included.

For a public repository, private configuration files must be excluded. In particular, local `.env` files containing database credentials, JWT secrets, or other sensitive values should not be published. A safe example configuration file may be included when appropriate, with secret values replaced by placeholders.

## 8.4 Developer Review and Responsibility

AI assistance does not replace the developer's responsibility. Suggestions need to be checked for correctness and compatibility before being used. The developer is responsible for:

- Understanding the requirement before making a change.
- Reviewing suggested code and instructions.
- Checking whether a suggestion fits the existing project structure.
- Applying or modifying changes as needed.
- Running the relevant part of the application and checking the result.
- Avoiding the publication of credentials or private configuration.

## 8.5 Benefits and Learning Experience

Using Code0 provided experience in communicating development requirements to an AI tool and evaluating the suggestions it returned. It also demonstrated how AI assistance can be combined with normal development practices such as code review, testing, debugging, and source-code management.

## 8.6 Conclusion

Code0 was used as an AI-assisted tool during the ExpenseTrack development workflow, including assistance with publishing the complete project to GitHub. The developer remained responsible for reviewing the work, managing the repository, and ensuring that the submitted project was appropriate for review.
