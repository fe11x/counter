write optimus -s ses_dc3de2b63ffeN5iHiIkaNBUa7r

# 吾记 (Wuji) - 极简安全日记本

这是一个纯前端、支持端到端加密、离线可用且拥有智能图床方案的极简日记应用。

## 安全的云端同步与图床配置指南 (SOP)

为了保证您的绝对数据安全与隐私，"吾记"采用 GitHub 的 **Fine-grained personal access tokens (细粒度访问令牌)**。这意味着您可以精确控制应用的权限，它**只能**操作日记数据和指定的图床仓库，绝对无法触碰您的其他私有代码库。

请按照以下 SOP 步骤生成最安全的 Token：

### 1. 准备工作
* 您需要有一个 GitHub 账号。
* 在 GitHub 上新建一个**公开的仓库 (Public Repository)**，专门用来做图床存放日记配图（例如命名为 `wuji-images`）。

### 2. 生成专属的安全 Token
1. 登录 GitHub，点击右上角头像，进入 **`Settings`** (设置)。
2. 左侧菜单滑到底部，点击 **`Developer settings`**。
3. 左侧点击 **`Personal access tokens`**，选择 **`Fine-grained tokens`**。
4. 点击右上角的 **`Generate new token`** 按钮。

### 3. 配置 Token 权限（关键！）
* **Token name**: 随意填写，例如 `Wuji-Diary-Token`。
* **Expiration**: 设置有效期（最长可设 1 年）。

**第一步：授权图床仓库 (Repository access)**
1. 选择 **`Only select repositories`**。
2. 在下拉列表中选择您刚刚创建的图床仓库（例如 `您的用户名/wuji-images`）。
3. 在下方的 **Permissions** 区域展开 **`Repository permissions`**。
4. 找到 **`Contents`** 项，将其权限修改为 **`Read and write`**。

**第二步：授权日记同步 (Account permissions)**
1. 展开最底部的 **`Account permissions`** 区域。
2. 找到 **`Gists`** 项。
3. 将其权限修改为 **`Read and write`**。

*注意：保持其他所有权限为 `No access`。*

### 4. 获取并在应用中填写
1. 点击最下方的 **`Generate token`** 按钮。
2. 复制生成的以 `github_pat_` 开头的字符串。
3. 打开"吾记"应用，进入右上角的设置界面。
4. 将复制的内容粘贴到 **`GitHub Token`** 框中。
5. 在 **`公开图床仓库`** 框中，填写您刚才授权的仓库完整路径（格式：`您的用户名/仓库名`，例如 `andy/wuji-images`）。

配置完成后，您不仅可以一键加密备份日记到 Gist，还可以在写日记时点击 `☁️ 公开` 按钮，将图片零负担地上传到自己的图床并使用高速 CDN 进行展示！

---

*参考: 第三方免费图床 https://imgloc.com (API 已限制跨域，建议使用上述 GitHub 方案)*
