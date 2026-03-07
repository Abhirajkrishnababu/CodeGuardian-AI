import * as vscode from 'vscode';

export class DebugPanel {

    public static show(explanation: string) {

        const panel = vscode.window.createWebviewPanel(
            "codeguardianDebug",
            "CodeGuardian Debug Assistant",
            vscode.ViewColumn.Beside,
            {}
        );

        panel.webview.html = this.getHtml(explanation);

    }

    private static getHtml(explanation: string): string {

        return `
        <html>
        <body style="font-family: Arial; padding:20px;">
            <h2>🐞 CodeGuardian AI Debugger</h2>
            <h3>AI Explanation</h3>
            <p>${explanation}</p>
        </body>
        </html>
        `;
    }

}