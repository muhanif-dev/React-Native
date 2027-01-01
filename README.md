# React Native Projects

This repository keeps each React Native app in its own numbered folder.

## Projects

- [Project 1 - Default App](project-01_default-app/README.md)
- [Project 2 - Styling Cards](project-02_styling-cards/README.md)

Each project has its own `package.json` and `package-lock.json`. Run npm commands from inside the project you are working on.

## Add another project

Create the next numbered folder at this level (for example, `project-03_my-app`) and keep its React Native files inside it. Commit from this repository root so GitHub stores all projects in this one repository.

```powershell
git add .
git commit -m "Add project 3"
git push
```

The root `.gitignore` excludes installed dependencies and generated Android/iOS build files. Keep source files, native project configuration, and lockfiles in Git.

T1
npm start -- --port 8083

T2
& "C:\Users\Muhammad Hanif\AppData\Local\Android\Sdk\platform-tools\adb.exe" devices -l

T2
npm run android -- --device 0H73A31I221000B8 --port 8083 --no-packager --active-arch-only