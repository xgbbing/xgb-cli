const path = require('path');
const fs = require('fs-extra');
const inquirer = require('inquirer');
const chalk = require('chalk');
const templates = require('../templates');
const { downloadTemplate } = require('../utils/download');
const logger = require('../utils/logger');

const ora = require('ora');

/**
 * Initialize a new project from GitHub template
 * @param {Object} options - Command options
 * @param {string} options.projectName - projectName
 * @param {string} options.template - GitHub template (format: owner/repo)
 */
async function initProject(projectName, options) {
  try {
    const answers = await promptUser(projectName, options)
    const { name, template } = answers;

    const targetDir = path.join(process.cwd(), name);

    if (fs.existsSync(targetDir)) {
      const { overwrite } = await inquirer.prompt([
        {
          type: 'confirm',
          name: 'overwrite',
          message: chalk.yellow(`目录${name}已经存在，是否覆盖？`),
          default: false
        }
      ]);

      if (!overwrite) {
        logger.warn('已取消创建')
        process.exit(0);
      }

      await fs.remove(targetDir);
    }

    const selectTemplate = templates.find(t => t.value === template)

    await downloadTemplate(selectTemplate.repo, targetDir);

    await updatePackageJson(targetDir, name);

    printSuccess(name);

  } catch (err) {
    logger.error(`创建项目失败： ${err.message}`)
    process.exit(1);
  }
}

async function promptUser(projectName, options) {
  const questions = []

  if (!projectName) {
    questions.push({
      type: 'input',
      name: 'name',
      message: '请输入项目名称：',
      default: 'my-app',
      validate(input) {
        if (!input.trim()) return '项目名称不能为空';
        if (!/^[a-zA-Z0-9-_]+$/.test(input)) return '项目名称只能包含字母、数字、下划线、中划线';
        return true;
      }
    });
  }

  if (!options.template) {
    questions.push({
      type: 'list',
      name: 'template',
      message: '请选择项目模板：',
      choices: templates.map(t => ({
        name: `${t.name} - ${chalk.gray(t.description)}`,
        value: t.value
      })),
    });
  }

  const answers = await inquirer.prompt(questions);

  return {
    name: projectName || answers.name,
    template: options.template || answers.template
  }
}

async function updatePackageJson(targetDir, projectName) {
  const pkgPath = path.join(targetDir, 'package.json');
  if (fs.existsSync(pkgPath)) {
    const pkg = await fs.readJson(pkgPath);
    pkg.name = projectName;
    pkg.version = '0.1.0';
    await fs.writeJson(pkgPath, pkg, { spaces: 2 });
  }
}

function printSuccess(name) {
  console.log()
  logger.success('✅ 项目初始化成功！')
  console.log()
  logger.info('👉 执行以下命令开始开发：')
  console.log()
  logger.warn(`  cd ${name}`)
  logger.warn('  pnpm install')
  logger.warn('  pnpm start')
  console.log()
}

module.exports = {
  initProject
};
