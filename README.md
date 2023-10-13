# Contracts React

This is react project built with Next.Js.

**Staging URL for testing:**
+ Admin: https://via-qa.contracts.via-trm-staging.com/admin/
+ Student: https://via-qa.contracts.via-trm-staging.com/intl/
+ Public: https://via-qa.contracts.via-trm-staging.com/public/

In above example: 
+ **via-qa** is client (subdomain)
+ **contracts** is applicaiton name
+ **via-trm-staging.com** in main domain

# Development Process
This project follows the pull request model with `dev` being the primary branch for development. All pull requests should be opened against the `dev` branch. Here are the steps to start working on a new ticket:
  ## 
    git checkout dev
    git pull
    git checkout -b CON-123

At least once a day, each developer should catch their branch up with any other changes that have been merged into dev. Here are the steps:
   ## 
    git checkout dev
    git pull
    git checkout CON-123
    git rebase dev
    git push -f origin CON-123

Rebasing accomplishes the same thing as "merging" except it doesn't create a merge commit. If you are working on a branch with another developer, use `git merge dev` instead of rebasing.

When a pull request is created, GitHub Actions automatically runs a workflow for your branch (and for every subsequent commit after the pull request is open). Make sure the build is passing for your pull request by clicking the "Details" link on your pull request. You can see the specific commands that are run by looking in `.github/workflows/pullrequest.yml`.
