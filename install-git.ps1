# Download Git for Windows
$url = "https://github.com/git-for-windows/git/releases/download/v2.42.0.windows.2/Git-2.42.0.2-64-bit.exe"
$outPath = "$env:TEMP\GitInstaller.exe"

Write-Host "Downloading Git installer..."
Invoke-WebRequest -Uri $url -OutFile $outPath

# Install Git
Write-Host "Installing Git..."
Start-Process -FilePath $outPath -ArgumentList "/VERYSILENT /NORESTART" -Wait

# Clean up
Remove-Item $outPath

Write-Host "Git installation complete. Please restart your terminal to use Git."