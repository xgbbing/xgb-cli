const { spawn } = require('child_process');
const ora = require('ora');
const chalk = require('chalk');

function installDeps(targetDir, packageManager = 'pnpm') {
  const spinner = ora({
    text: `正在使用 ${chalk.cyan(packageManager)} 安装依赖...`,
    color: 'cyan'
  }).start();

  return new Promise((resolve, reject) => {
    // windows 兼容
    const isWin = process.platform === 'win32';
    const cmd = isWin ? `${packageManager}.cmd` : packageManager;

    const child = spawn(cmd, ['install'], {
      cwd: targetDir, // 在项目目录下执行
      stdio: 'inherit' // 继承父进程的输出
    });

    child.on('close', (code) => {
      if (code !== 0) {
        spinner.fail(chalk.red('依赖安装失败'));
        reject(new Error(`${packageManager} install 失败，退出码： ${code}`));
      } else {
        spinner.succeed(chalk.green('依赖安装成功'));
        resolve();
      }
    })

    child.on('error', (err) => {
      spinner.fail(chalk.red('依赖安装出错'));
      reject(err);
    });
  })
}

module.exports = {
  installDeps
}