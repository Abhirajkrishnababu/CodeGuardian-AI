import * as vscode from 'vscode';
import { explainBug } from './ai/aiService';

let diagnosticCollection: vscode.DiagnosticCollection;

export function activate(context: vscode.ExtensionContext) {

    console.log("CodeGuardian AI Activated!");
    vscode.window.showInformationMessage("CodeGuardian AI Started");

    diagnosticCollection = vscode.languages.createDiagnosticCollection("codeguardian");
    context.subscriptions.push(diagnosticCollection);

    const changeListener = vscode.workspace.onDidChangeTextDocument((event) => {

        const document = event.document;

        if (document.languageId !== "javascript") {
            return;
        }

        analyzeCode(document);

    });

    context.subscriptions.push(changeListener);

    // Register Quick Fix provider
    context.subscriptions.push(
        vscode.languages.registerCodeActionsProvider(
            "javascript",
            new QuickFixProvider(),
            {
                providedCodeActionKinds: [vscode.CodeActionKind.QuickFix]
            }
        )
    );
}

async function analyzeCode(document: vscode.TextDocument) {

    const text = document.getText();
    const diagnostics: vscode.Diagnostic[] = [];

    if (text.includes("==")) {

        const explanation = await explainBug(text);

        vscode.window.showInformationMessage(explanation,
            { modal: true }
        );

        const lines = text.split("\n");

        lines.forEach((line, index) => {

            const bugIndex = line.indexOf("==");

            if (bugIndex !== -1 && !line.includes("===")) {

                const range = new vscode.Range(
                    new vscode.Position(index, bugIndex),
                    new vscode.Position(index, bugIndex + 2)
                );

                const diagnostic = new vscode.Diagnostic(
                    range,
                    "Possible bug: use === instead of ==",
                    vscode.DiagnosticSeverity.Warning
                );

                diagnostic.code = "replace-with-triple-equals";

                diagnostics.push(diagnostic);
            }

        });
    }

    diagnosticCollection.set(document.uri, diagnostics);
}

class QuickFixProvider implements vscode.CodeActionProvider {

    provideCodeActions(
        document: vscode.TextDocument,
        range: vscode.Range,
        context: vscode.CodeActionContext
    ): vscode.CodeAction[] {

        const actions: vscode.CodeAction[] = [];

        context.diagnostics.forEach(diagnostic => {

            if (diagnostic.code === "replace-with-triple-equals") {

                const fix = new vscode.CodeAction(
                    "Replace == with ===",
                    vscode.CodeActionKind.QuickFix
                );

                fix.edit = new vscode.WorkspaceEdit();
                fix.edit.replace(
                    document.uri,
                    diagnostic.range,
                    "===".substring(0, 3)
                );

                actions.push(fix);
            }

        });

        return actions;
    }
}

export function deactivate() {}