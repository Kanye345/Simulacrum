using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Runtime.InteropServices;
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
        Text = AppName;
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
        Application.Run(window);
    }
}
