import { stat } from "node:fs/promises";

for (const filename of [
  "Bible_talking-Windows-x64-offline.zip",
  "Bible_talking.apk",
]) {
  const path = new URL(`../public/downloads/${filename}`, import.meta.url);
  const file = await stat(path).catch(() => null);
  if (!file?.isFile() || file.size === 0) {
    throw new Error(
      `缺少安装包 public/downloads/${filename}；请补齐文件后构建，避免发布失效的下载入口。`,
    );
  }
}
console.log("下载文件检查通过。");
