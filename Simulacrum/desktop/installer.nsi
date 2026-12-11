; Simulacrum setup: per user, no admin, %LOCALAPPDATA%\Programs\Simulacrum.
; Built by build.ps1 -Installer:
;   makensis /DVERSION=X.Y.Z /DSRCDIR=<dist\Simulacrum> /DOUTFILE=<setup.exe> installer.nsi
; Switches: /S silent, /RELAUNCH (with /S) opens the app when done, /D=<folder> another folder (last switch).

Unicode true
ManifestDPIAware true

!ifndef VERSION
  !error "VERSION is not defined (makensis /DVERSION=X.Y.Z)"
!endif
!ifndef SRCDIR
  !error "SRCDIR is not defined (the built dist\Simulacrum folder)"
!endif
!ifndef OUTFILE
  !define OUTFILE "Simulacrum-setup-${VERSION}.exe"
!endif

!define APPNAME "Simulacrum"
!define APPEXE "Simulacrum.exe"
!define PUBLISHER "Kanye345"
!define UNINSTEXE "Uninstall Simulacrum.exe"
!define UNINSTKEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APPNAME}"
!define WV2CLIENT "Microsoft\EdgeUpdate\Clients\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}"

Name "${APPNAME}"
OutFile "${OUTFILE}"
RequestExecutionLevel user
SetCompressor /SOLID lzma
InstallDir "$LOCALAPPDATA\Programs\${APPNAME}"
BrandingText "${APPNAME} ${VERSION}"
ShowInstDetails hide
ShowUninstDetails hide

VIProductVersion "${VERSION}.0"
VIFileVersion "${VERSION}.0"
VIAddVersionKey "ProductName" "${APPNAME}"
VIAddVersionKey "ProductVersion" "${VERSION}"
VIAddVersionKey "FileVersion" "${VERSION}"
VIAddVersionKey "FileDescription" "${APPNAME} ${VERSION} setup"
VIAddVersionKey "CompanyName" "${PUBLISHER}"
VIAddVersionKey "LegalCopyright" "${PUBLISHER}"

!include "MUI2.nsh"
!include "LogicLib.nsh"
!include "FileFunc.nsh"

!define MUI_ICON "${SRCDIR}\app.ico"
!define MUI_UNICON "${SRCDIR}\app.ico"
!define MUI_ABORTWARNING
!define MUI_WELCOMEPAGE_TITLE "Install ${APPNAME} ${VERSION}"
!define MUI_WELCOMEPAGE_TEXT "${APPNAME} is a damage calculator for Warframe.$\r$\n$\r$\nIt installs for your Windows account only and needs no administrator rights. If an earlier version is installed, it is updated in place and your saved builds and settings are kept.$\r$\n$\r$\nClick Install to continue."
!define MUI_FINISHPAGE_RUN
!define MUI_FINISHPAGE_RUN_TEXT "Launch ${APPNAME}"
!define MUI_FINISHPAGE_RUN_FUNCTION LaunchApp

!define MUI_PAGE_CUSTOMFUNCTION_SHOW WelcomeShow
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "English"

; The welcome page has no directory page after it, so its Next button installs.
Function WelcomeShow
  GetDlgItem $0 $HWNDPARENT 1
  SendMessage $0 ${WM_SETTEXT} 0 "STR:&Install"
FunctionEnd

; The app's own files: the same list as install.ps1. Anything else in the folder is left alone.
!macro RemoveOwnedFiles
  RMDir /r "$INSTDIR\app"
  Delete "$INSTDIR\app.ico"
  Delete "$INSTDIR\${APPEXE}"
  Delete "$INSTDIR\Microsoft.Web.WebView2.Core.dll"
  Delete "$INSTDIR\Microsoft.Web.WebView2.WinForms.dll"
  Delete "$INSTDIR\WebView2Loader.dll"
  Delete "$INSTDIR\install.ps1"
  Delete "$INSTDIR\uninstall.ps1"
!macroend

; Closes Simulacrum when it runs from $INSTDIR. A running exe cannot be opened for writing, which tells
; whether it runs without a plugin. Interactive: asks first. Silent (the in-app update): waits up to 10 s
; for the app to close itself, then closes it.
!macro CloseRunningApp un
Function ${un}StopApp
  ; The setup is 32-bit: Get-Process cannot read a 64-bit process's path from there, Win32_Process can.
  nsExec::Exec `powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "$$p = [IO.Path]::GetFullPath('$INSTDIR\${APPEXE}'); Get-CimInstance Win32_Process | Where-Object { $$_.Name -eq '${APPEXE}' -and $$_.ExecutablePath -eq $$p } | ForEach-Object { $$q = Get-Process -Id $$_.ProcessId -ErrorAction SilentlyContinue; if ($$q) { [void]$$q.CloseMainWindow(); if (-not $$q.WaitForExit(4000)) { $$q.Kill() } } }"`
  Pop $0
FunctionEnd

Function ${un}CloseRunningApp
  StrCpy $R9 0
  ${Do}
    ${IfNot} ${FileExists} "$INSTDIR\${APPEXE}"
      Return
    ${EndIf}
    ClearErrors
    FileOpen $R8 "$INSTDIR\${APPEXE}" a
    ${IfNot} ${Errors}
      FileClose $R8
      Return
    ${EndIf}
    ${If} ${Silent}
      ${If} $R9 >= 40
        Abort "${APPNAME} is still running and could not be closed."
      ${ElseIf} $R9 >= 20
        Call ${un}StopApp
      ${EndIf}
      Sleep 500
    ${Else}
      MessageBox MB_OKCANCEL|MB_ICONEXCLAMATION "${APPNAME} is open.$\r$\n$\r$\nClick OK to close it and continue, or Cancel to stop." /SD IDOK IDOK +2
      Quit
      DetailPrint "Closing ${APPNAME}"
      Call ${un}StopApp
      Sleep 1000
    ${EndIf}
    IntOp $R9 $R9 + 1
  ${Loop}
FunctionEnd
!macroend
!insertmacro CloseRunningApp ""
!insertmacro CloseRunningApp "un."

Function LaunchApp
  SetOutPath "$INSTDIR"
  Exec '"$INSTDIR\${APPEXE}"'
FunctionEnd

; WebView2 Runtime: Microsoft's documented check is a "pv" value other than empty or 0.0.0.0 under the
; EdgeUpdate client key, per machine (32-bit view) or per user.
Function EnsureWebView2
  ReadRegStr $0 HKLM "SOFTWARE\WOW6432Node\${WV2CLIENT}" "pv"
  ${If} $0 == ""
  ${OrIf} $0 == "0.0.0.0"
    ReadRegStr $0 HKLM "SOFTWARE\${WV2CLIENT}" "pv"
  ${EndIf}
  ${If} $0 == ""
  ${OrIf} $0 == "0.0.0.0"
    ReadRegStr $0 HKCU "Software\${WV2CLIENT}" "pv"
  ${EndIf}
  ${If} $0 != ""
  ${AndIf} $0 != "0.0.0.0"
    DetailPrint "WebView2 Runtime $0 found"
    Return
  ${EndIf}

  ${IfNot} ${Silent}
    MessageBox MB_YESNO|MB_ICONQUESTION "${APPNAME} needs the Microsoft Edge WebView2 Runtime, which is not installed.$\r$\n$\r$\nDownload and install it now from Microsoft?" IDYES +2
    Return
  ${EndIf}
  DetailPrint "Downloading the WebView2 Runtime installer from Microsoft"
  StrCpy $1 "$TEMP\MicrosoftEdgeWebview2Setup.exe"
  Delete $1
  nsExec::Exec `powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor 3072; Invoke-WebRequest -UseBasicParsing -Uri 'https://go.microsoft.com/fwlink/p/?LinkId=2124703' -OutFile '$1'"`
  Pop $0
  ${IfNot} ${FileExists} $1
    MessageBox MB_OK|MB_ICONEXCLAMATION "The WebView2 Runtime could not be downloaded. Install it from https://developer.microsoft.com/microsoft-edge/webview2/ and then start ${APPNAME}." /SD IDOK
    Return
  ${EndIf}
  DetailPrint "Installing the WebView2 Runtime"
  ${If} ${Silent}
    ExecWait '"$1" /silent /install' $0
  ${Else}
    ExecWait '"$1" /install' $0
  ${EndIf}
  Delete $1
FunctionEnd

Section "Install"
  SetShellVarContext current
  Call CloseRunningApp

  SetOutPath "$INSTDIR"
  !insertmacro RemoveOwnedFiles
  SetOutPath "$INSTDIR\app"
  File /r "${SRCDIR}\app\*.*"
  SetOutPath "$INSTDIR"
  File "${SRCDIR}\${APPEXE}"
  File "${SRCDIR}\app.ico"
  File "${SRCDIR}\Microsoft.Web.WebView2.Core.dll"
  File "${SRCDIR}\Microsoft.Web.WebView2.WinForms.dll"
  File "${SRCDIR}\WebView2Loader.dll"
  WriteUninstaller "$INSTDIR\${UNINSTEXE}"

  ; Same names as install.ps1 makes, so an install from there is taken over rather than doubled.
  CreateShortcut "$DESKTOP\${APPNAME}.lnk" "$INSTDIR\${APPEXE}" "" "$INSTDIR\app.ico" 0 SW_SHOWNORMAL "" "${APPNAME}"
  CreateShortcut "$SMPROGRAMS\${APPNAME}.lnk" "$INSTDIR\${APPEXE}" "" "$INSTDIR\app.ico" 0 SW_SHOWNORMAL "" "${APPNAME}"

  WriteRegStr HKCU "${UNINSTKEY}" "DisplayName" "${APPNAME}"
  WriteRegStr HKCU "${UNINSTKEY}" "DisplayVersion" "${VERSION}"
  WriteRegStr HKCU "${UNINSTKEY}" "Publisher" "${PUBLISHER}"
  WriteRegStr HKCU "${UNINSTKEY}" "DisplayIcon" "$INSTDIR\app.ico"
  WriteRegStr HKCU "${UNINSTKEY}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${UNINSTKEY}" "UninstallString" '"$INSTDIR\${UNINSTEXE}"'
  WriteRegStr HKCU "${UNINSTKEY}" "QuietUninstallString" '"$INSTDIR\${UNINSTEXE}" /S'
  WriteRegStr HKCU "${UNINSTKEY}" "URLInfoAbout" "https://github.com/Kanye345/Simulacrum"
  WriteRegDWORD HKCU "${UNINSTKEY}" "NoModify" 1
  WriteRegDWORD HKCU "${UNINSTKEY}" "NoRepair" 1
  ${GetSize} "$INSTDIR\app" "/S=0K" $0 $1 $2
  ${GetSize} "$INSTDIR" "/M=*.* /S=0K /G=0" $3 $1 $2
  IntOp $0 $0 + $3
  WriteRegDWORD HKCU "${UNINSTKEY}" "EstimatedSize" $0

  Call EnsureWebView2
SectionEnd

Function .onInstSuccess
  ${If} ${Silent}
    ${GetParameters} $R0
    ClearErrors
    ${GetOptions} $R0 "/RELAUNCH" $R1
    ${IfNot} ${Errors}
      Call LaunchApp
    ${EndIf}
  ${EndIf}
FunctionEnd

Section "Uninstall"
  SetShellVarContext current
  Call un.CloseRunningApp

  !insertmacro RemoveOwnedFiles
  Delete "$INSTDIR\${UNINSTEXE}"
  Delete "$DESKTOP\${APPNAME}.lnk"
  Delete "$SMPROGRAMS\${APPNAME}.lnk"
  DeleteRegKey HKCU "${UNINSTKEY}"
  ; Removed only when nothing else is left in it.
  RMDir "$INSTDIR"

  ; Saved builds, settings and the WebView profile live in %LOCALAPPDATA%\Simulacrum, outside the
  ; install folder. Kept unless the user says otherwise; a silent uninstall always keeps them.
  ${If} ${FileExists} "$LOCALAPPDATA\${APPNAME}\*.*"
    MessageBox MB_YESNO|MB_ICONQUESTION|MB_DEFBUTTON2 "Also delete your ${APPNAME} data (saved builds, settings and the app's browser data in $LOCALAPPDATA\${APPNAME})?" /SD IDNO IDNO keep
    RMDir /r "$LOCALAPPDATA\${APPNAME}"
    keep:
  ${EndIf}
SectionEnd
