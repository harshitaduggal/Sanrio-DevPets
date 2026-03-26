const vscode = require('vscode');

function activate(context) {
  console.log("🔥 Melody extension ACTIVATED");

  const disposable = vscode.commands.registerCommand('melody-pet.start', function () {
    vscode.window.showInformationMessage("Melody started!");
  });

  context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = {
  activate,
  deactivate
};