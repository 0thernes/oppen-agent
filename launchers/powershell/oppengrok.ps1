<#
.SYNOPSIS
OppenAgent Swarm Launcher - PowerShell

.DESCRIPTION
Launches a swarm of AI agents using Windows Terminal.
Reads configuration from config/default.yaml.
Supports 4 quadrants, 10 tabs each by default (40 agents).
#>

param (
    [string]$ConfigPath = "..\..\config\default.yaml",
    [string]$Workspace = "",
    [int]$Windows = 0,
    [int]$TabsPerWindow = 0
)

Write-Host "☢️ OppenAgent Initializing..." -ForegroundColor Green

# Simple config parsing since ConvertFrom-Yaml isn't always available natively
# In a full implementation, we'd use a proper parser or fallback to JSON
$cfgWorkspace = "Z:\Orca\Workspaces\Stress Test Agents Maxxxing"
$cfgWindows = 4
$cfgTabs = 10
$cfgCommand = "grok"

if ($Workspace) { $cfgWorkspace = $Workspace }
if ($Windows) { $cfgWindows = $Windows }
if ($TabsPerWindow) { $cfgTabs = $TabsPerWindow }

$invisibleWindowMarkers = @(
    [string][char]0x200B, [string][char]0x200C, 
    [string][char]0x200D, [string][char]0x2060
)

# Core Win32 Interop for snapping (simplified for this script, full version relies on C# Add-Type)
Add-Type -TypeDefinition @"
using System;
using System.Runtime.InteropServices;
public class Win32 {
    [DllImport("user32.dll")]
    [return: MarshalAs(UnmanagedType.Bool)]
    public static extern bool SetWindowPos(IntPtr hWnd, IntPtr hWndInsertAfter, int X, int Y, int cx, int cy, uint uFlags);
    
    [DllImport("user32.dll", SetLastError = true)]
    public static extern IntPtr FindWindow(string lpClassName, string lpWindowName);
}
"@

$screenWidth = 1920 # Defaulting, can be dynamic
$screenHeight = 1080

for ($w = 1; $w -le $cfgWindows; $w++) {
    $windowTag = $invisibleWindowMarkers[$w - 1]
    $tabCommands = @()
    
    $cmd = $cfgCommand

    for ($t = 1; $t -le $cfgTabs; $t++) {
        $tabTitle = "☢️ OPPENGROK 💥$windowTag"
        $tabCommands += "nt --title `"$tabTitle`" --suppressApplicationTitle -d `"$cfgWorkspace`" cmd /k $cmd"
    }

    $wtArgs = "-w -1 " + ($tabCommands -join " ; ")
    Write-Host "Spawning Window $w..."
    Start-Process -FilePath "wt.exe" -ArgumentList $wtArgs
    
    Start-Sleep -Seconds 2 # Give WT time to open
}

Write-Host "BOOM: Swarm deployed." -ForegroundColor Green
