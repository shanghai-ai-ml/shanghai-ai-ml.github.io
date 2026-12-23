@echo off
setlocal
cd /d "%~dp0.." || exit /b 1

where ruby.exe >nul 2>nul
if errorlevel 1 if exist "%LOCALAPPDATA%\Programs\Ruby33\bin\ruby.exe" (
  set "PATH=%LOCALAPPDATA%\Programs\Ruby33\bin;%PATH%"
)
where ruby.exe >nul 2>nul
if errorlevel 1 (
  echo Ruby was not found. Install Ruby+Devkit 3.3, run ridk install, and restart VS Code. 1>&2
  exit /b 1
)

set "BUNDLE_GEMFILE=%~dp0Gemfile"
set "BUNDLE_PATH=%LOCALAPPDATA%\ShanghaiAI-ML\preview-gems"
set "JEKYLL_ENV=development"

ruby -S bundle --version >nul 2>nul
if errorlevel 1 (
  echo Bundler was not found. Run gem install bundler, then retry. 1>&2
  exit /b 1
)

ruby -S bundle check >nul 2>nul
if errorlevel 1 (
  echo Installing Jekyll preview dependencies...
  ruby -S bundle install
  if errorlevel 1 exit /b 1
)

echo Starting Jekyll preview
ruby -S bundle exec jekyll serve --config "_config.yml,.vscode/preview.yml" --host 127.0.0.1 --port 4000 --livereload --force_polling --destination "%TEMP%\shanghai-ai-ml-jekyll-preview"
exit /b %errorlevel%
