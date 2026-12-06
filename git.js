//? git -> vcs
//? vcs -> version control system
//* -> system that tracks the changes made to files over time, allowing multiple people to collaborate on a project and manage different versions of files.


//? git & gitHub -> version control system & web-based platform for hosting and collaborating on Git repositories

//* install
// 1. Download and install Git from the official website (https://git-scm.com/).
// 2. Configure Git with your name and email address using the following commands in the terminal:
//    git config --global user.name "Your Name"
//    git config --global user.email "your.email@example.com"

//* git config --global --list
//* git config --global init.defaultBranch main
//* git config --global pull.rebase false

//? git 3-stage workflow -> 
//* 1. working directory, 
//* 2. staging area(index) -> ready state, 
//* 3. repository (Repo) -> committed state

//? initialized empty git repository ->
// * git init ->initialize a new Git repository in the current directory

//! wd -> staging area -> repo
//! modify -> stage -> commit

//? move selected changes to the staging area ->
//* git add <file> -> stage a specific file
//* git add . -> stage all changes in the current directory and its subdirectories
//* git add -A -> stage all changes, including new files, modified files, and deleted files

//? save staged changes in git history ->
//* git commit -m "commit message" -> commit the staged changes with a descriptive message

//? check repository status ->
//* git status -> check the status of the repository, including staged and unstaged changes

//* git diff -> show the differences between the working directory and the staging area or between commits

//* git diff --staged -> show the differences between the staging area and the last commit

//? commit history ->
//* git log -> view the commit history of the repository, including commit hashes, author information, and commit messages

//* git log --oneline -> view a condensed version of the commit history, showing only the commit hashes and messages

//? ignore files ->
//* gitignore file -> specify files and directories that should be ignored by Git

//* Branching in Git ->
// independent lines of development in a Git repository, allowing multiple features or bug fixes to be worked on simultaneously without interfering with each other.

//? git branch <branch-name> -> create a new branch

//? git switch <branch-name> -> switch to a different branch

//? git branch -d <branch-name> -> delete a branch
//? git branch -D <branch-name> -> force delete a branch

//? git checkout <branch-name> -> switch to a different branch

//? git merge <branch-name> -> merge changes from one branch into another

//* types of merge

//?1. Fast-forward merge -> occurs when the branch being merged is a direct descendant of the current branch
// a-> b-> c- main
//         c ->d -> e <- test 
// a-> b-> c
//         c ->d -> e <- test <- main

//? 2. Three-way merge -> occurs when the branches have diverged and have different commit histories
// a-> b-> c-> f -> g<- main
//         c ->d -> e <- test 
// a-> b-> c -> f-> g
//                  => M -> merge commit
//         c ->d -> e

//todo: merge conflicts -> occur when Git is unable to automatically merge changes from different branches due to conflicting modifications in the same file or lines of code.

//todo: git restore -> used to discard changes in the working directory and restore files to their previous state

//todo: git reset -> used to undo commits and move the current branch pointer to a previous commit, effectively discarding changes made after that commit

//todo: git revert -> used to create a new commit that undoes the changes made in a previous commit, without modifying the commit history

// git rebase -> used to reapply commits from one branch onto another branch, creating a linear commit history and allowing for cleaner integration of changes

//git cherry-pick -> used to apply a specific commit from one branch onto another branch, allowing selective integration of changes without merging the entire branch

//git stash -> used to temporarily save changes in the working directory that are not ready to be committed, allowing you to switch branches or work on other tasks without losing your changes

//workflow -> git stash save "message" -> save changes to the stash with an optional message
//git stash list -> view the list of stashed changes
//git stash apply -> apply the most recent stashed changes to the working directory
//git stash pop -> apply the most recent stashed changes and remove them from the stash
//git stash drop -> remove a specific stash from the stash list

// working directory -> staging area -> repository

//* github -> GitHub is a cloud-based platform used to store, manage, share, and collaborate on Git repositories.

//? git remote add origin <origin_url>
//? git remote -v -> list remote url

//? git push origin <branch-name> -> push local branch to remote repository

//? git pull origin <branch-name> -> fetch and merge changes from the remote repository to the local branch

//* pull request (PR) -> a feature of GitHub that allows developers to propose changes to a repository by submitting a request for review and merging
