# 部署到 GitHub Pages

## 前置要求
1. GitHub 账号
2. 本地已安装 Git

## 部署步骤

### 1. 创建 GitHub 仓库

1. 登录 GitHub (https://github.com)
2. 点击右上角 "+" → "New repository"
3. 仓库名称填写：`huabang-printing-website`
4. 选择 Private（私有）或 Public（公开）
5. 点击 "Create repository"

### 2. 本地初始化并推送

在 `huabang-printing-website` 目录下执行：

```bash
git init
git add .
git commit -m "feat: complete printing company website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/huabang-printing-website.git
git push -u origin main
```

### 3. 启用 GitHub Pages

1. 在 GitHub 仓库页面点击 "Settings"
2. 左侧菜单找到 "Pages"
3. Source 下选择 "Deploy from a branch"
4. Branch 选择 "main"，文件夹选择 "/(root)"
5. 点击 "Save"

### 4. 配置 Supabase

1. 创建 Supabase 账号 (https://supabase.com)
2. 创建新项目
3. 在项目设置中找到 `URL` 和 `anon public` key
4. 替换 `js/supabase-client.js` 中的：
   - `YOUR_SUPABASE_URL` → 你的 Supabase URL
   - `YOUR_SUPABASE_ANON_KEY` → 你的 anon key

### 5. 创建 Supabase 数据表

在 Supabase SQL Editor 中执行：

```sql
-- 询价表
CREATE TABLE inquiries (
  id SERIAL PRIMARY KEY,
  company TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  item TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  unit_price DECIMAL NOT NULL,
  other TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 留言表
CREATE TABLE messages (
  id SERIAL PRIMARY KEY,
  company TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  item TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  unit_price DECIMAL NOT NULL,
  other TEXT,
  views INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 启用 Row Level Security (RLS)
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- 允许匿名插入
CREATE POLICY "Allow anonymous inserts" ON inquiries FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "Allow anonymous inserts" ON messages FOR INSERT TO anon WITH CHECK (true);

-- 允许公开读取（用于展示留言板）
CREATE POLICY "Allow public read" ON messages FOR SELECT TO anon USING (true);

-- 创建增加浏览量的函数
CREATE OR REPLACE FUNCTION increment_message_views(message_id INTEGER)
RETURNS void AS $$
BEGIN
  UPDATE messages SET views = views + 1 WHERE id = message_id;
END;
$$ LANGUAGE plpgsql;

-- 允许调用 RPC
CREATE POLICY "Allow RPC" ON messages FOR SELECT TO anon USING (true);
```

### 6. 验证部署

等待约 2-3 分钟，访问：
```
https://YOUR_USERNAME.github.io/huabang-printing-website/
```

## 注意事项

- 如果网站未正常显示，检查 GitHub Pages 设置中的 branch 和文件夹
- 确保 Supabase 的 RLS 策略正确配置，否则无法写入数据
- 首次部署可能需要 5-10 分钟生效