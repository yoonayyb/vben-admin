// 导入类型 ApplicationPluginOptions（仅用于类型检查）
import type { ApplicationPluginOptions } from '../typing'; // 导入自定义类型

// 导入 node 的同步文件存在检查函数
import { existsSync } from 'node:fs'; // 用于检测 .env 文件是否存在
// 导入路径拼接工具
import { join } from 'node:path'; // 用于拼接 .env 文件路径

// 导入内部封装的 fs（可能是带 promise 的文件操作封装）
import { fs } from '@vben/node-utils'; // 读取 .env 文件内容用

// 导入 dotenv 用于解析 env 文件内容
import dotenv from 'dotenv'; // 解析 key=value 格式

// 将字符串值解析为布尔值：严格等于 'true' 时返回 true
const getBoolean = (value: string | undefined) => value === 'true'; // 布尔转换器

// 获取字符串类型的环境变量，若为 undefined 则返回回退值
const getString = (value: string | undefined, fallback: string) =>
  value ?? fallback; // 字符串防空处理

// 将字符串转换为数字，若转换结果为 NaN 或 0 则返回回退值
const getNumber = (value: string | undefined, fallback: number) =>
  Number(value) || fallback; // 数字转换，注意 "0" 会返回 fallback

/**
 * 获取当前环境下生效的配置文件名列表（按优先级）
 * 例如：['.env', '.env.local', '.env.production', '.env.production.local']
 */
function getConfFiles() {
  const script = process.env.npm_lifecycle_script as string; // 读取 npm 脚本命令
  const reg = /--mode ([\d_a-z]+)/; // 匹配 --mode 参数
  const result = reg.exec(script); // 提取 mode 值
  let mode = 'production'; // 默认 mode 为 production
  if (result) {
    mode = result[1] as string; // 如果能匹配到则使用匹配值
  }
  return ['.env', '.env.local', `.env.${mode}`, `.env.${mode}.local`]; // 返回优先级数组
}

/**
 * 从指定的 .env 文件集合中加载并返回以 match 前缀开头的环境变量
 * @param match 要匹配的前缀，默认为 'VITE_GLOB_'
 * @param confFiles 要读取的 .env 文件名列表
 */
async function loadEnv<T = Record<string, string>>(
  match = 'VITE_GLOB_', // 默认匹配前缀
  confFiles = getConfFiles(), // 默认使用 getConfFiles 推断的文件列表
) {
  let envConfig = {}; // 用于合并多个 .env 文件的结果

  for (const confFile of confFiles) {
    try {
      const confFilePath = join(process.cwd(), confFile); // 拼接当前工作目录下的 .env 路径
      if (existsSync(confFilePath)) {
        const envPath = await fs.readFile(confFilePath, {
          encoding: 'utf8',
        }); // 异步读取文件内容
        const env = dotenv.parse(envPath); // 解析 key=value 为对象
        envConfig = { ...envConfig, ...env }; // 合并到总配置中（后面的覆盖前面的）
      }
    } catch (error) {
      console.error(`Error while parsing ${confFile}`, error); // 解析失败时记录错误但继续
    }
  }
  const reg = new RegExp(`^(${match})`); // 构建正则以匹配前缀
  Object.keys(envConfig).forEach((key) => {
    if (!reg.test(key)) {
      Reflect.deleteProperty(envConfig, key); // 删除不匹配前缀的键
    }
  });
  return envConfig as T; // 返回并断言为泛型类型
}

/**
 * 读取并转换 VITE_ 前缀的环境变量为具体配置项（含类型转换）
 * - match: 要匹配的前缀，默认 'VITE_'
 * - confFiles: .env 文件列表，默认由 getConfFiles 推断
 *
 * 返回值包含部分 ApplicationPluginOptions 以及基础字段（appTitle/base/port）
 */
async function loadAndConvertEnv(
  match = 'VITE_', // 默认匹配 VITE_ 前缀
  confFiles = getConfFiles(), // 默认使用推断的 .env 文件列表
): Promise<
  {
    appTitle: string; // 应用标题
    base: string; // 基础路径
    port: number; // 端口号
  } & Partial<ApplicationPluginOptions>
> {
  const envConfig = await loadEnv(match, confFiles); // 加载原始 env 配置对象

  const {
    VITE_APP_TITLE,
    VITE_ARCHIVER,
    VITE_BASE,
    VITE_COMPRESS,
    VITE_DEVTOOLS,
    VITE_INJECT_APP_LOADING,
    VITE_NITRO_MOCK,
    VITE_PORT,
    VITE_PWA,
    VITE_VISUALIZER,
  } = envConfig; // 从 envConfig 中解构所需字段

  const compressTypes = (VITE_COMPRESS ?? '') // 将压缩类型字符串拆分为数组
    .split(',')
    .filter((item) => item === 'brotli' || item === 'gzip'); // 仅保留支持的类型

  return {
    appTitle: getString(VITE_APP_TITLE, 'Vben Admin'), // 应用标题，默认为 'Vben Admin'
    archiver: getBoolean(VITE_ARCHIVER), // 是否启用归档功能（布尔）
    base: getString(VITE_BASE, '/'), // 应用基础路径，默认为 '/'
    compress: compressTypes.length > 0, // 是否启用压缩
    compressTypes, // 具体启用的压缩类型数组
    devtools: getBoolean(VITE_DEVTOOLS), // 是否启用 devtools
    injectAppLoading: getBoolean(VITE_INJECT_APP_LOADING), // 是否注入全局 loading
    nitroMock: getBoolean(VITE_NITRO_MOCK), // 是否启用 nitro mock
    port: getNumber(VITE_PORT, 5173), // 端口号，默认 5173
    pwa: getBoolean(VITE_PWA), // 是否启用 PWA
    visualizer: getBoolean(VITE_VISUALIZER), // 是否启用打包可视化
  };
}

// 导出两个函数供外部使用：loadAndConvertEnv 与 loadEnv
export { loadAndConvertEnv, loadEnv }; // 导出函数
