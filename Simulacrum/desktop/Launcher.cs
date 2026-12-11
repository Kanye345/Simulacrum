using System;
using System.Collections;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.Globalization;
using System.IO;
using System.Net;
using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading.Tasks;
using System.Web.Script.Serialization;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;
// Shows the calculator in a window of its own without a title bar. The page's app bar carries the
// window buttons and moves the window (site/js/app.js, initHost); it talks to this host in short words.
internal sealed class CalculatorWindow : Form
{
    public const string AppName = "Simulacrum";

    // Thickness of the edge that takes the pointer for resizing, at 96 dpi. The page covers the rest.
    private const int Edge = 3;
    private const int Corner = 12;

    private const int WM_NCCALCSIZE = 0x0083, WM_NCHITTEST = 0x0084, WM_NCLBUTTONDOWN = 0x00A1;
    private const int HTCLIENT = 1, HTCAPTION = 2, HTLEFT = 10, HTRIGHT = 11, HTTOP = 12, HTTOPLEFT = 13, HTTOPRIGHT = 14, HTBOTTOM = 15, HTBOTTOMLEFT = 16, HTBOTTOMRIGHT = 17;
    private const int SM_CXSIZEFRAME = 32, SM_CYSIZEFRAME = 33, SM_CXPADDEDBORDER = 92;

    [DllImport("user32.dll")] private static extern bool ReleaseCapture();
    [DllImport("user32.dll")] private static extern IntPtr SendMessage(IntPtr hWnd, int msg, IntPtr wParam, IntPtr lParam);
    [DllImport("user32.dll")] private static extern int GetSystemMetrics(int index);

    [StructLayout(LayoutKind.Sequential)]
    private struct RECT { public int Left, Top, Right, Bottom; }

    private readonly WebView2 web = new WebView2();
    private readonly string page;
    private readonly string checkFile;
    private FormWindowState shownState = FormWindowState.Normal;

    // checkFile: write what the page reports to this file and quit, without ever showing the window.
    public CalculatorWindow(string page, string checkFile)
    {
        this.page = page;
        this.checkFile = checkFile;
        Text = AppName + " " + AppVersion.Text;
        try { Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath); } catch (Exception) { }
        // The colour behind the page until it has drawn, and of the resize edge: the app bar's own.
        BackColor = Color.FromArgb(0x11, 0x27, 0x3a);
        StartPosition = FormStartPosition.CenterScreen;
        float scale = DeviceDpi / 96f;
        MinimumSize = new Size((int)(960 * scale), (int)(600 * scale));
        Size = new Size((int)(1400 * scale), (int)(900 * scale));
        web.Dock = DockStyle.Fill;
        web.DefaultBackgroundColor = BackColor;
        Controls.Add(web);
        FitEdge();
        if (checkFile != null)
        {
            // Never shown; and far off every screen in case something shows it after all.
            ShowInTaskbar = false;
            StartPosition = FormStartPosition.Manual;
            Location = new Point(-32000, -32000);
        }
    }

    private int Scaled(int value) { return (int)Math.Round(value * DeviceDpi / 96.0); }

    // A maximized window has no edge to grab.
    private void FitEdge()
    {
        Padding = new Padding(WindowState == FormWindowState.Maximized ? 0 : Scaled(Edge));
    }

    public async void Start()
    {
        try
        {
            string local = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
            string data = Path.Combine(local, AppName, "webview");
            Directory.CreateDirectory(data);
            CoreWebView2Environment environment = await CoreWebView2Environment.CreateAsync(null, data, null);
            await web.EnsureCoreWebView2Async(environment);
        }
        catch (Exception ex)
        {
            Fail("The Microsoft Edge WebView2 Runtime is required to run " + AppName + ", but it could not be started.\n\nInstall or repair it (it comes with Windows 11 and Microsoft Edge) and try again.\n\n" + ex.Message);
            return;
        }
        CoreWebView2 core = web.CoreWebView2;
        core.Settings.IsStatusBarEnabled = false;
        // Lets the page mark its app bar as the handle of the window (app-region: drag).
        core.Settings.IsNonClientRegionSupportEnabled = true;
        core.WebMessageReceived += OnPageMessage;
        core.NewWindowRequested += delegate(object sender, CoreWebView2NewWindowRequestedEventArgs e) { e.Handled = true; OpenOutside(e.Uri); };
        core.NavigationStarting += delegate(object sender, CoreWebView2NavigationStartingEventArgs e)
        {
            // Links to the wiki open in the browser; the window keeps the calculator.
            if (e.Uri.StartsWith("http://", StringComparison.OrdinalIgnoreCase) || e.Uri.StartsWith("https://", StringComparison.OrdinalIgnoreCase)) { e.Cancel = true; OpenOutside(e.Uri); }
        };
        if (checkFile != null) core.NavigationCompleted += OnCheckLoaded;
        core.Navigate(new Uri(page).AbsoluteUri);
    }

    private void Fail(string text)
    {
        if (checkFile != null) { File.WriteAllText(checkFile, "error: " + text); Application.Exit(); return; }
        MessageBox.Show(text, AppName, MessageBoxButtons.OK, MessageBoxIcon.Warning);
        Close();
    }

    private static void OpenOutside(string uri)
    {
        if (!uri.StartsWith("http://", StringComparison.OrdinalIgnoreCase) && !uri.StartsWith("https://", StringComparison.OrdinalIgnoreCase)) return;
        try { Process.Start(new ProcessStartInfo(uri) { UseShellExecute = true }); } catch (Exception) { }
    }

    private void OnPageMessage(object sender, CoreWebView2WebMessageReceivedEventArgs e)
    {
        string word;
        try { word = e.TryGetWebMessageAsString(); } catch (Exception) { return; }
        if (word == "minimize") WindowState = FormWindowState.Minimized;
        else if (word == "maximize") WindowState = WindowState == FormWindowState.Maximized ? FormWindowState.Normal : FormWindowState.Maximized;
        else if (word == "close") Close();
        else if (word == "drag") { ReleaseCapture(); SendMessage(Handle, WM_NCLBUTTONDOWN, (IntPtr)HTCAPTION, IntPtr.Zero); }
    }

    private async void OnCheckLoaded(object sender, CoreWebView2NavigationCompletedEventArgs e)
    {
        try
        {
            string script = "JSON.stringify({ title: document.title, host: document.documentElement.dataset.host || '', buttons: !document.getElementById('winbar').hidden, tabs: document.querySelectorAll('.tab').length, width: innerWidth, height: innerHeight })";
            string result = "";
            // The page boots asynchronously: ask until its tabs are drawn, at most five seconds.
            for (int i = 0; i < 25; i++)
            {
                result = await web.CoreWebView2.ExecuteScriptAsync(script);
                if (!result.Contains("\\\"tabs\\\":0")) break;
                await System.Threading.Tasks.Task.Delay(200);
            }
            File.WriteAllText(checkFile, "loaded: " + e.IsSuccess + " " + result);
        }
        catch (Exception ex) { File.WriteAllText(checkFile, "error: " + ex.Message); }
        Application.Exit();
    }

    protected override void OnResize(EventArgs e)
    {
        base.OnResize(e);
        FitEdge();
        if (WindowState == FormWindowState.Minimized || WindowState == shownState) return;
        shownState = WindowState;
        if (web.CoreWebView2 != null) web.CoreWebView2.PostWebMessageAsString(shownState == FormWindowState.Maximized ? "maximized" : "restored");
    }

    protected override void WndProc(ref Message m)
    {
        if (m.Msg == WM_NCCALCSIZE && m.WParam != IntPtr.Zero)
        {
            // No title bar and no frame: the client area is the whole window. A maximized window
            // reaches past the screen by the frame's thickness, so that much is taken off again.
            if (WindowState == FormWindowState.Maximized)
            {
                RECT rect = (RECT)Marshal.PtrToStructure(m.LParam, typeof(RECT));
                int x = GetSystemMetrics(SM_CXSIZEFRAME) + GetSystemMetrics(SM_CXPADDEDBORDER);
                int y = GetSystemMetrics(SM_CYSIZEFRAME) + GetSystemMetrics(SM_CXPADDEDBORDER);
                rect.Left += x; rect.Right -= x; rect.Top += y; rect.Bottom -= y;
                Marshal.StructureToPtr(rect, m.LParam, false);
            }
            m.Result = IntPtr.Zero;
            return;
        }
        if (m.Msg == WM_NCHITTEST && WindowState == FormWindowState.Normal)
        {
            long packed = m.LParam.ToInt64();
            Point at = PointToClient(new Point(unchecked((short)(packed & 0xFFFF)), unchecked((short)((packed >> 16) & 0xFFFF))));
            int edge = Scaled(Edge), corner = Scaled(Corner);
            bool left = at.X < edge, right = at.X >= ClientSize.Width - edge, top = at.Y < edge, bottom = at.Y >= ClientSize.Height - edge;
            bool nearLeft = at.X < corner, nearRight = at.X >= ClientSize.Width - corner, nearTop = at.Y < corner, nearBottom = at.Y >= ClientSize.Height - corner;
            int hit = HTCLIENT;
            if ((top || left) && nearTop && nearLeft) hit = HTTOPLEFT;
            else if ((top || right) && nearTop && nearRight) hit = HTTOPRIGHT;
            else if ((bottom || left) && nearBottom && nearLeft) hit = HTBOTTOMLEFT;
            else if ((bottom || right) && nearBottom && nearRight) hit = HTBOTTOMRIGHT;
            else if (left) hit = HTLEFT;
            else if (right) hit = HTRIGHT;
            else if (top) hit = HTTOP;
            else if (bottom) hit = HTBOTTOM;
            m.Result = (IntPtr)hit;
            return;
        }
        base.WndProc(ref m);
    }
}

internal static class Launcher
{
    [STAThread]
    private static void Main(string[] args)
    {
        Application.EnableVisualStyles();
        string dir = AppDomain.CurrentDomain.BaseDirectory;
        string page = Path.Combine(dir, "app", "index.html");
        // --check <file>: load the page without showing a window, write what it reports, quit.
        string checkFile = args.Length == 2 && args[0] == "--check" ? args[1] : null;
        if (!File.Exists(page))
        {
            if (checkFile != null) { File.WriteAllText(checkFile, "error: page not found"); return; }
            MessageBox.Show("The calculator page was not found:\n" + page, CalculatorWindow.AppName, MessageBoxButtons.OK, MessageBoxIcon.Error);
            return;
        }
        CalculatorWindow window = new CalculatorWindow(page, checkFile);
        if (checkFile != null)
        {
            // The handle exists, the window is never shown.
            IntPtr handle = window.Handle;
            Timer limit = new Timer();
            limit.Interval = 40000;
            limit.Tick += delegate { File.WriteAllText(checkFile, "error: no answer after 40 s"); Application.Exit(); };
            limit.Start();
            window.Start();
            Application.Run();
            return;
        }
        window.Load += delegate { window.Start(); };
        window.Shown += delegate { Updater.Start(window); };
        Application.Run(window);
    }
}

internal sealed class ReleaseInfo
{
    public string Version, Notes, DownloadUrl, Sha256, FileName;
}

// Checks the GitHub releases once per start (at most every six hours), offers a newer version and
// hands over to its setup. Every failure is quiet: it goes to update.log and the app carries on.
internal static class Updater
{
    private const string LatestUrl = "https://api.github.com/repos/Kanye345/Simulacrum/releases/latest";
    // Replaces LatestUrl (for testing against a local copy of the answer); also lifts the six-hour pause.
    private const string UrlVariable = "SIMULACRUM_UPDATE_URL";
    private static readonly TimeSpan Pause = TimeSpan.FromHours(6);
    private static readonly object logLock = new object();

    private static string DataFolder { get { return Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), CalculatorWindow.AppName); } }
    private static string StateFile { get { return Path.Combine(DataFolder, "update.json"); } }
    private static string LogFile { get { return Path.Combine(DataFolder, "update.log"); } }
    public static string DownloadFolder { get { return Path.Combine(Path.GetTempPath(), "Simulacrum-update"); } }
    public static string UserAgent { get { return CalculatorWindow.AppName + "/" + AppVersion.Text + " (+https://github.com/Kanye345/Simulacrum)"; } }

    public static void Start(Form window)
    {
        string custom = Environment.GetEnvironmentVariable(UrlVariable);
        bool overridden = !string.IsNullOrEmpty(custom);
        string url = overridden ? custom : LatestUrl;
        ServicePointManager.SecurityProtocol |= SecurityProtocolType.Tls12;
        Task.Factory.StartNew(delegate { Check(window, url, overridden); }, TaskCreationOptions.LongRunning);
    }

    private static void Check(Form window, string url, bool overridden)
    {
        try
        {
            // Leaves the start of the app (page, WebView) to itself.
            System.Threading.Thread.Sleep(overridden ? 1000 : 4000);
            Dictionary<string, object> state = LoadState();
            DateTime last;
            object lastText;
            if (!overridden && state.TryGetValue("lastCheck", out lastText)
                && DateTime.TryParse(Convert.ToString(lastText, CultureInfo.InvariantCulture), CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind, out last))
            {
                TimeSpan since = DateTime.UtcNow - last.ToUniversalTime();
                if (since >= TimeSpan.Zero && since < Pause) return;
            }
            state["lastCheck"] = DateTime.UtcNow.ToString("o", CultureInfo.InvariantCulture);
            SaveState(state);
            CleanDownloads();

            ReleaseInfo release = Fetch(url, overridden);
            if (release == null) return;
            object skipped;
            if (state.TryGetValue("skipped", out skipped) && Convert.ToString(skipped, CultureInfo.InvariantCulture) == release.Version)
            {
                Log("v" + release.Version + " is available but was skipped");
                return;
            }
            Log("v" + release.Version + " is available (running " + AppVersion.Text + ")");
            if (window.IsDisposed) return;
            window.BeginInvoke(new Action(delegate
            {
                try { Offer(window, release); }
                catch (Exception ex) { Log("update prompt failed: " + ex.Message); }
            }));
        }
        catch (Exception ex) { Log("check failed: " + ex.Message); }
    }

    private static void Offer(Form window, ReleaseInfo release)
    {
        if (window.IsDisposed) return;
        UpdateChoice choice;
        using (UpdateDialog dialog = new UpdateDialog(release))
        {
            dialog.ShowDialog(window);
            choice = dialog.Choice;
        }
        if (choice == UpdateChoice.Skip)
        {
            Dictionary<string, object> state = LoadState();
            state["skipped"] = release.Version;
            SaveState(state);
            Log("v" + release.Version + " skipped by the user");
        }
        else if (choice == UpdateChoice.Install) window.Close();
        else Log("v" + release.Version + " put off until a later start");
    }

    private static ReleaseInfo Fetch(string url, bool overridden)
    {
        JavaScriptSerializer serializer = new JavaScriptSerializer();
        serializer.MaxJsonLength = int.MaxValue;
        Dictionary<string, object> root = serializer.Deserialize<Dictionary<string, object>>(GetText(url, "application/vnd.github+json"));
        if (root == null) throw new InvalidDataException("empty answer");
        if (Flag(root, "draft") || Flag(root, "prerelease")) { Log("latest release is a draft or prerelease; ignored"); return null; }
        string tag = Str(root, "tag_name");
        Match m = Regex.Match(tag, @"^v(\d+)\.(\d+)\.(\d+)$");
        if (!m.Success) { Log("tag '" + tag + "' is not vX.Y.Z; ignored"); return null; }
        Version latest = new Version(int.Parse(m.Groups[1].Value, CultureInfo.InvariantCulture), int.Parse(m.Groups[2].Value, CultureInfo.InvariantCulture), int.Parse(m.Groups[3].Value, CultureInfo.InvariantCulture));
        if (latest <= new Version(AppVersion.Text)) { Log("up to date (" + AppVersion.Text + ", latest " + tag + ")"); return null; }

        string version = latest.ToString(3);
        string setupName = "Simulacrum-setup-" + version + ".exe";
        Dictionary<string, object> setup = null, sum = null;
        object assets;
        if (root.TryGetValue("assets", out assets) && assets is IEnumerable)
        {
            foreach (object item in (IEnumerable)assets)
            {
                Dictionary<string, object> asset = item as Dictionary<string, object>;
                if (asset == null) continue;
                string name = Str(asset, "name");
                if (name == setupName) setup = asset;
                else if (name == setupName + ".sha256") sum = asset;
            }
        }
        if (setup == null) { Log(tag + " has no asset " + setupName + "; ignored"); return null; }
        string download = Str(setup, "browser_download_url");
        if (!download.StartsWith("https://", StringComparison.OrdinalIgnoreCase) && !(overridden && download.StartsWith("http://", StringComparison.OrdinalIgnoreCase)))
        {
            Log(setupName + " has no https download address; ignored");
            return null;
        }

        string hash = null;
        string digest = Str(setup, "digest");
        if (digest.StartsWith("sha256:", StringComparison.OrdinalIgnoreCase)) hash = digest.Substring(7);
        else if (sum != null)
        {
            Match found = Regex.Match(GetText(Str(sum, "browser_download_url"), "*/*"), "\\b[0-9a-fA-F]{64}\\b");
            if (found.Success) hash = found.Value;
        }
        if (hash == null || !Regex.IsMatch(hash, "^[0-9a-fA-F]{64}$")) { Log(setupName + " has no SHA-256 to check it against; not offered"); return null; }

        ReleaseInfo release = new ReleaseInfo();
        release.Version = version;
        release.Notes = Str(root, "body");
        release.DownloadUrl = download;
        release.Sha256 = hash.ToLowerInvariant();
        release.FileName = setupName;
        return release;
    }

    private static string GetText(string url, string accept)
    {
        HttpWebRequest request = (HttpWebRequest)WebRequest.Create(url);
        request.UserAgent = UserAgent;
        request.Accept = accept;
        request.Timeout = 15000;
        request.ReadWriteTimeout = 15000;
        using (WebResponse response = request.GetResponse())
        using (StreamReader reader = new StreamReader(response.GetResponseStream(), Encoding.UTF8))
            return reader.ReadToEnd();
    }

    private static bool Flag(Dictionary<string, object> map, string key)
    {
        object value;
        return map.TryGetValue(key, out value) && value is bool && (bool)value;
    }

    private static string Str(Dictionary<string, object> map, string key)
    {
        object value;
        return map.TryGetValue(key, out value) && value != null ? Convert.ToString(value, CultureInfo.InvariantCulture) : "";
    }

    public static string Sha256Of(string file)
    {
        using (FileStream stream = File.OpenRead(file))
        using (SHA256 sha = SHA256.Create())
            return BitConverter.ToString(sha.ComputeHash(stream)).Replace("-", "").ToLowerInvariant();
    }

    // Setups of earlier updates; the one that ran has finished by the next start.
    private static void CleanDownloads()
    {
        try
        {
            if (!Directory.Exists(DownloadFolder)) return;
            foreach (string file in Directory.GetFiles(DownloadFolder))
                try { File.Delete(file); } catch (Exception) { }
        }
        catch (Exception) { }
    }

    private static Dictionary<string, object> LoadState()
    {
        try
        {
            if (File.Exists(StateFile))
            {
                Dictionary<string, object> state = new JavaScriptSerializer().Deserialize<Dictionary<string, object>>(File.ReadAllText(StateFile, Encoding.UTF8));
                if (state != null) return state;
            }
        }
        catch (Exception ex) { Log("update.json unreadable, starting afresh: " + ex.Message); }
        return new Dictionary<string, object>();
    }

    private static void SaveState(Dictionary<string, object> state)
    {
        try
        {
            Directory.CreateDirectory(DataFolder);
            File.WriteAllText(StateFile, new JavaScriptSerializer().Serialize(state), new UTF8Encoding(false));
        }
        catch (Exception ex) { Log("could not write update.json: " + ex.Message); }
    }

    public static void Log(string line)
    {
        lock (logLock)
        {
            try
            {
                Directory.CreateDirectory(DataFolder);
                FileInfo file = new FileInfo(LogFile);
                if (file.Exists && file.Length > 256 * 1024) file.Delete();
                File.AppendAllText(LogFile, DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss", CultureInfo.InvariantCulture) + "  " + line + Environment.NewLine, new UTF8Encoding(false));
            }
            catch (Exception) { }
        }
    }
}

internal enum UpdateChoice { Later, Skip, Install }

internal sealed class UpdateDialog : Form
{
    private const int NotesLimit = 1500;
    private readonly ReleaseInfo release;
    private readonly Button install, later, skip;
    private readonly ProgressBar progress;
    private readonly Label status;
    private readonly TextBox notes;
    private WebClient client;
    private string target;

    public UpdateChoice Choice = UpdateChoice.Later;

    public UpdateDialog(ReleaseInfo release)
    {
        this.release = release;
        Text = CalculatorWindow.AppName + " update";
        Font = SystemFonts.MessageBoxFont;
        AutoScaleMode = AutoScaleMode.None;
        FormBorderStyle = FormBorderStyle.FixedDialog;
        MaximizeBox = false;
        MinimizeBox = false;
        ShowInTaskbar = false;
        StartPosition = FormStartPosition.CenterParent;
        AutoSize = true;
        AutoSizeMode = AutoSizeMode.GrowAndShrink;
        BackColor = SystemColors.Window;
        try { Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath); } catch (Exception) { }

        int width = S(460);
        TableLayoutPanel layout = new TableLayoutPanel();
        layout.ColumnCount = 1;
        layout.AutoSize = true;
        layout.AutoSizeMode = AutoSizeMode.GrowAndShrink;
        layout.Padding = new Padding(S(18), S(16), S(18), S(14));

        Label title = new Label();
        title.Text = "Update available: v" + release.Version;
        title.AutoSize = true;
        title.Font = new Font(Font.FontFamily, Font.Size * 1.3f, FontStyle.Bold);
        title.Margin = new Padding(0, 0, 0, S(4));

        Label sub = new Label();
        sub.Text = "You have version " + AppVersion.Text + ". Installing closes Simulacrum, updates it and opens it again. Your builds and settings are kept.";
        sub.AutoSize = true;
        sub.MaximumSize = new Size(width, 0);
        sub.Margin = new Padding(0, 0, 0, S(10));

        notes = new TextBox();
        notes.Multiline = true;
        notes.ReadOnly = true;
        notes.ScrollBars = ScrollBars.Vertical;
        notes.BackColor = SystemColors.Window;
        notes.Size = new Size(width, S(170));
        notes.Margin = new Padding(0);
        notes.Text = PlainNotes(release.Notes);

        status = new Label();
        status.AutoSize = true;
        status.MaximumSize = new Size(width, 0);
        status.Margin = new Padding(0, S(10), 0, 0);
        status.Visible = false;

        progress = new ProgressBar();
        progress.Size = new Size(width, S(12));
        progress.Margin = new Padding(0, S(6), 0, 0);
        progress.Visible = false;

        FlowLayoutPanel buttons = new FlowLayoutPanel();
        buttons.FlowDirection = FlowDirection.RightToLeft;
        buttons.WrapContents = false;
        buttons.AutoSize = true;
        buttons.Anchor = AnchorStyles.Right;
        buttons.Margin = new Padding(0, S(14), 0, 0);
        install = MakeButton("Install now");
        later = MakeButton("Later");
        skip = MakeButton("Skip this version");
        buttons.Controls.Add(install);
        buttons.Controls.Add(later);
        buttons.Controls.Add(skip);
        install.Click += delegate { StartInstall(); };
        later.Click += delegate { Choice = UpdateChoice.Later; Close(); };
        skip.Click += delegate { Choice = UpdateChoice.Skip; Close(); };
        AcceptButton = install;
        CancelButton = later;

        layout.Controls.Add(title);
        layout.Controls.Add(sub);
        layout.Controls.Add(notes);
        layout.Controls.Add(status);
        layout.Controls.Add(progress);
        layout.Controls.Add(buttons);
        Controls.Add(layout);
        ActiveControl = install;

        Shown += delegate { notes.SelectionLength = 0; };
        FormClosing += delegate { if (client != null && client.IsBusy) client.CancelAsync(); };
    }

    private int S(int value) { return (int)Math.Round(value * DeviceDpi / 96.0); }

    private Button MakeButton(string text)
    {
        Button button = new Button();
        button.Text = text;
        button.AutoSize = true;
        button.MinimumSize = new Size(S(92), S(28));
        button.Padding = new Padding(S(6), 0, S(6), 0);
        button.Margin = new Padding(S(8), 0, 0, 0);
        button.UseVisualStyleBackColor = true;
        return button;
    }

    // The release body is Markdown; the box shows it as plain text, without the markup characters.
    private static string PlainNotes(string body)
    {
        string text = (body ?? "").Replace("\r\n", "\n").Replace('\r', '\n');
        text = Regex.Replace(text, @"^\s{0,3}#+\s*", "", RegexOptions.Multiline);
        text = Regex.Replace(text, @"\[([^\]]+)\]\([^)]*\)", "$1");
        text = text.Replace("**", "").Replace("__", "").Replace("`", "");
        text = text.Trim();
        if (text.Length > NotesLimit) text = text.Substring(0, NotesLimit).TrimEnd() + "\n...";
        if (text.Length == 0) text = "No release notes.";
        return text.Replace("\n", "\r\n");
    }

    private void StartInstall()
    {
        install.Enabled = false;
        skip.Enabled = false;
        later.Text = "Cancel";
        status.Text = "Downloading v" + release.Version + "...";
        status.Visible = true;
        progress.Value = 0;
        progress.Visible = true;
        try
        {
            Directory.CreateDirectory(Updater.DownloadFolder);
            target = Path.Combine(Updater.DownloadFolder, release.FileName);
            client = new WebClient();
            client.Headers[HttpRequestHeader.UserAgent] = Updater.UserAgent;
            client.DownloadProgressChanged += delegate(object sender, DownloadProgressChangedEventArgs e)
            {
                if (e.TotalBytesToReceive > 0)
                {
                    progress.Value = Math.Max(0, Math.Min(100, e.ProgressPercentage));
                    status.Text = string.Format(CultureInfo.InvariantCulture, "Downloading v{0}: {1:0.0} of {2:0.0} MB", release.Version, e.BytesReceived / 1048576.0, e.TotalBytesToReceive / 1048576.0);
                }
            };
            client.DownloadFileCompleted += OnDownloaded;
            Updater.Log("downloading " + release.DownloadUrl);
            client.DownloadFileAsync(new Uri(release.DownloadUrl), target);
        }
        catch (Exception ex)
        {
            Updater.Log("download could not start: " + ex.Message);
            Fail("The download could not start. Simulacrum will offer the update again on a later start.");
        }
    }

    private void OnDownloaded(object sender, System.ComponentModel.AsyncCompletedEventArgs e)
    {
        if (e.Cancelled) { Updater.Log("download cancelled"); TryDelete(target); return; }
        if (e.Error != null)
        {
            Updater.Log("download failed: " + e.Error.Message);
            TryDelete(target);
            Fail("The download failed. Simulacrum will offer the update again on a later start.");
            return;
        }
        string actual;
        try { actual = Updater.Sha256Of(target); }
        catch (Exception ex) { Updater.Log("could not read the download: " + ex.Message); Fail("The download could not be checked, so it was not installed."); return; }
        if (actual != release.Sha256)
        {
            Updater.Log("checksum mismatch for " + release.FileName + ": expected " + release.Sha256 + ", got " + actual + "; not installed");
            TryDelete(target);
            Fail("The download did not match its published checksum, so it was not installed.");
            return;
        }
        try
        {
            ProcessStartInfo start = new ProcessStartInfo(target, "/S /RELAUNCH");
            start.UseShellExecute = true;
            Process.Start(start);
        }
        catch (Exception ex)
        {
            Updater.Log("setup could not start: " + ex.Message);
            Fail("The installer could not be started.");
            return;
        }
        Updater.Log("checksum ok; started " + release.FileName + " /S /RELAUNCH and closing");
        Choice = UpdateChoice.Install;
        Close();
    }

    private void Fail(string message)
    {
        progress.Visible = false;
        status.Text = message;
        status.Visible = true;
        later.Text = "Close";
        later.Enabled = true;
    }

    private static void TryDelete(string file)
    {
        try { if (file != null && File.Exists(file)) File.Delete(file); } catch (Exception) { }
    }
}

