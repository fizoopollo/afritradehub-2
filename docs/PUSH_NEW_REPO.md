# Export this project to a **new** GitHub repo

Your local `origin` is set to:

**https://github.com/fizoopollo/afritradehub-2.git**

(If you want another name, change it after step 2 below.)

## 1. Create the empty repo on GitHub

1. Open [https://github.com/new](https://github.com/new)
2. **Repository name:** `afritradehub-2` (or any name you like)
3. Leave **empty** — no README, .gitignore, or license
4. Click **Create repository**

## 2. If you used a different name

```powershell
cd "c:\Users\fezza\Afritradehub 2"
git remote set-url origin https://github.com/fizoopollo/YOUR_REPO_NAME.git
```

## 3. Push this project

```powershell
cd "c:\Users\fezza\Afritradehub 2"
git push -u origin master
```

After that, the code lives only in the new repo (not in whatever you used before).

## About the old `Afritradehub` repo

If you already pushed there by mistake and don’t want that repo:

- On GitHub: **Settings → Danger zone → Delete this repository** for `fizoopollo/Afritradehub`, or  
- Leave it and ignore it; your canonical remote is the new one.
