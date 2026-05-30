const downloadGitRepo = require('download-git-repo');
const ora = require('ora');
const chalk = require('chalk');

/**
 * Download template
 * @param {string} repo - GitHub repo (github:user/repo#branch)
 * @param {string} targetDir - Target directory
 */
async function downloadTemplate(repo, targetDir) {
  const spinner = ora({
    text: `正在下载模板 ${chalk.cyan(repo)}...`,
    color: 'cyan'
  }).start();

  return new Promise((resolve, reject) => {
    downloadGitRepo(repo, targetDir,
      {
        clone: false
      }, // false 用 download，true 用 git clone （私有仓库用 true）
      (err) => {
        if (err) {
          spinner.fail('模板下载失败');
          reject(err);
        } else {
          spinner.succeed('模板下载成功');
          resolve();
        }
      });
  });
}

module.exports = { downloadTemplate };