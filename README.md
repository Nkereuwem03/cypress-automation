# Cypress UI and API Test Automation

A JavaScript test automation framework for web UI and REST API testing using Cypress. It includes reusable commands, fixtures and data-driven tests, Page Object Model (POM) examples, Mochawesome reports, Jenkins and GitHub Actions workflows, and Slack notifications.

## Table of contents

- [Test coverage](#test-coverage)
- [Technology stack](#technology-stack)
- [Getting started](#getting-started)
- [Running tests](#running-tests)
- [Reports and artifacts](#reports-and-artifacts)
- [Continuous integration](#continuous-integration)
- [Project structure](#project-structure)
- [Custom commands](#custom-commands)
- [Testing practices](#testing-practice)
- [Contributing](#contributing)
- [License](#license)
- [References](#references)

## Test coverage

### Web UI

- Login and authentication
- Form fields and input validation
- Dropdowns, checkboxes, and radio buttons
- Mouse operations and navigation
- Assertions and element interactions
- Iframe handling
- Screenshots and video recording

### REST API

- GET, POST, PUT, and DELETE requests
- API request chaining
- Headers and cookies
- Query parameters and response parsing
- JSON and XML response handling
- JSON schema validation with AJV
- Data-driven API tests

Authentication examples include Basic, bearer token, OAuth 2.0, and API key authentication.

### Framework capabilities

- Page Object Model (POM)
- Reusable Cypress custom commands
- Fixture-based and data-driven testing
- Configurable run-mode and open-mode retries
- Environment variable management
- Mochawesome HTML and JSON reporting
- Jenkins and GitHub Actions integration
- Slack workflow notifications

## Technology stack

| Technology | Purpose |
| --- | --- |
| [Cypress](https://docs.cypress.io/) | UI and API test automation |
| JavaScript | Test implementation |
| Node.js and npm | Runtime and dependency management |
| [Mochawesome](https://github.com/cypress-io/cypress-mochawesome-reporter) | HTML and JSON test reporting |
| [AJV](https://ajv.js.org/) | JSON schema validation |
| [xml2js](https://github.com/Leonidas-from-XIV/node-xml2js) | XML response parsing |
| [Jenkins](https://www.jenkins.io/doc/book/pipeline/) | Continuous integration |
| [GitHub Actions](https://docs.github.com/en/actions) | Automated workflow execution |
| Slack | CI/CD notifications |
| Git | Version control |

## Getting started

### Prerequisites

- Git
- Node.js and npm
- A supported browser for browser-specific runs

The framework was verified locally with Node.js 24.24.0 and npm 11.21.3. Cypress version requirements may vary, so use the Node.js version compatible with your installed Cypress release.

### Installation

```sh
git clone https://github.com/Nkereuwem03/cypress-automation.git
cd cypress-automation
npm ci
npx cypress verify
```

### Environment variables

Create `cypress.env.json` in the project root when tests require credentials, tokens, or API keys:

```json
{
  "client_id": "your_github_client_id",
  "client_secret": "your_github_client_secret",
  "code": "your_github_oauth_code",
  "username": "your_username",
  "password": "your_password",
  "github_token": "your_github_token",
  "appid": "your_openweathermap_api_key"
}
```

Use test-specific credentials and include only the variables required by the specs you run. `cypress.env.json` is excluded from Git; never commit real credentials. Configure sensitive values through environment variables or the secret-management mechanism provided by your CI platform.

## Running tests

| Task | Command |
| --- | --- |
| Open Cypress Test Runner | `npm run cy:open` |
| Run headless tests | `npm run cy:run` or `npm test` |
| Run tests in Chrome | `npm run cy:chrome` |
| Run a specific spec | `npx cypress run --spec "cypress/e2e/dropdowns.cy.js"` |
| Run in Firefox | `npx cypress run --browser firefox` |
| Run in Edge | `npx cypress run --browser edge` |

The selected browser must be installed and supported by Cypress. See [Launching browsers](https://docs.cypress.io/app/references/launching-browsers).

## Reports and artifacts

Mochawesome generates HTML and JSON reports after headless execution. Cypress also creates screenshots and videos based on the project configuration.

| Artifact | Output |
| --- | --- |
| HTML and JSON reports | `cypress/reports/mochawesome/` |
| Screenshots | `cypress/screenshots/` |
| Videos | `cypress/videos/` |

Open the generated HTML report in a browser to review test results. Reporter options include charts, embedded screenshots, inline assets, and timestamped filenames.

These outputs are excluded from version control and can be archived in CI. Cypress is configured to retry failed runs three times in both run and open modes and to record videos.

## Continuous integration

### Jenkins

[`Jenkinsfile`](Jenkinsfile) defines a declarative pipeline that:

1. Checks out the repository.
2. Verifies Node.js and npm.
3. Installs dependencies with `npm ci`.
4. Runs Cypress tests with `npm run cy:run`.
5. Archives reports, screenshots, and videos after the build, including failed builds.

The pipeline sets a Node.js installation path for the Jenkins service account. Update `PATH` in the `Jenkinsfile` if your agent or Node.js installation uses a different location.

### GitHub Actions

[`.github/workflows/cypress.yml`](.github/workflows/cypress.yml) runs on pushes and pull requests targeting `main`, installs dependencies, executes Cypress in Chrome, uploads Mochawesome reports, publishes reports through GitHub Pages, and sends Slack notifications.

Configure application credentials in GitHub repository secrets rather than committing them. The workflow uses `GITHUB_TOKEN` (provided by GitHub Actions) and expects `SLACK_WEBHOOK_URL` plus any application secrets used by the tests.

### Slack notifications

The GitHub Actions workflow sends start and completion notifications to the configured Slack channel. Configure the Slack integration and `SLACK_WEBHOOK_URL` in GitHub Actions secrets.

## Project structure

```text
cypress-automation/
├── .github/workflows/cypress.yml
├── cypress/
│   ├── e2e/
│   │   └── APITesting/
│   ├── fixtures/
│   │   └── postRequests/
│   ├── pageObjectModel/
│   ├── reports/mochawesome/
│   ├── screenshots/
│   ├── videos/
│   └── support/
│       ├── commands.js
│       └── e2e.js
├── cypress.config.js
├── Jenkinsfile
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Custom commands

| Command | Purpose |
| --- | --- |
| `cy.getIframe(selector)` | Access elements within an iframe |
| `cy.clickLink(linkText)` | Click an inventory link by label and verify the selected product |
| `cy.loginApp(url, username, password)` | Visit an application and submit supplied login credentials |

## Testing practice

- Keep test data in fixtures and separate from test logic where practical.
- Reuse common operations through custom Cypress commands.
- Organize page interactions using POM classes.
- Manage credentials through environment variables and CI secrets.
- Use descriptive test and suite names.
- Preserve test evidence through reports, screenshots, and videos.
- Exercise specs locally before relying on CI pipelines.

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss the proposed change.

## License

The package metadata declares the MIT license.

## References

- [Cypress Documentation](https://docs.cypress.io/)
- [Cypress Best Practices](https://docs.cypress.io/app/core-concepts/best-practices)
- [Jenkins Pipeline Documentation](https://www.jenkins.io/doc/book/pipeline/)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
