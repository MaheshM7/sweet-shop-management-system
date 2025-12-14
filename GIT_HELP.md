# How to Push Your Code

Your terminal says `git` is not recognized. This is a common Windows issue.

## Solution 1: Use Git Bash (Recommended)
1.  Search for an app called **"Git Bash"** on your computer and open it.
2.  Type `cd e:/Projects/food-del` and press Enter.
3.  Run the push command:
    ```bash
    git push -u origin main
    ```

## Solution 2: Use Full Path (If installed)
If you can't find Git Bash, try pasting this exact command into your current PowerShell window:
```powershell
& "C:\Program Files\Git\bin\git.exe" push -u origin main
```

## Description
This happens because Git isn't in your system "Path". Using Git Bash or the full path fixes it.
