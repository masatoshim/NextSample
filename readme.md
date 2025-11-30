\*VS Code の拡張機能「Markdown Preview Enhanced」をインストール  
\*「Markdown-preview-enhanced: Enable Extended Table Syntax」にチェック

# Next の活用

## 1. Next の基本

### 1-1. Next アプリを作成する

- Next.js の最新バージョンは 15 となっていますが、まだ新しすぎて、周辺ライブラリが使えなかったりなど不具合が多い  
  `> npx create-next-app@latest`
- 本プロジェクトではバージョン 14 を指定する  
  `> npx create-next-app@14.2.16`
  ```md
  √ What is your project named? ... my-next
  √ Would you like to use TypeScript? ... No / **Yes**
  √ Would you like to use ESLint? ... No / **Yes**
  √ Would you like to use Tailwind CSS? ... No / **Yes**
  √ Would you like to use `src/` directory? ... **No** / Yes
  √ Would you like to use App Router? (recommended) ... No / **Yes**
  √ Would you like to customize the default import alias (@/\*)? ... **No** / Yes
  ```
- Next アプリを実行  
  アプリに移動  
  `> cd my-next`  
  ビルドを実行  
  `> npm run build`  
  アプリを実行  
  `> npm start`  
  アプリを実行：修正を即反映  
  `> npm run dev`

- App Router  
  フォルダーベースのルーター

### 1-2. App Router の基本

- App Router における予約ファイル

  | ファイル名    | 概要                               |
  | ------------- | ---------------------------------- |
  | layout.tsx    | レイアウト（ページの枠組み）を作成 |
  | page.tsx      | ページの中核                       |
  | loading.tsx   | ローディングの UI を生成           |
  | error.tsx     | エラーページを生成                 |
  | not-found.tsx | エラーページを生成（Not Found 時） |

- App Router のルートパラメータ
  | フォルダー階層（例） | 対応するリクエスト | パラメータ |
  | ------------- | ---- |---- |
  | /app/notes/[id]/page.tsx | /notes/108 | {id: '108'} |
  | /app/search/[...keywords]/page.tsx | /search/react/next | {keywords: ['react', 'next']} |
  | /app/search/\[[...keywords]]/page.tsx | /search | {} |
  | ^ | /search/react/next | {keywords: ['react', 'next']} |

  - [名前]
    単一のパラメータ
  - [...名前]
    キャッチオールセグメント
  - \[[...名前]]
    省略可能なキャッチオールセグメント

## Next アプリの作成

- 使用する API  
  API: https://www.googleapis.com/books/v1/volumes?q=react

- Prisma の準備

  1. Prisma のインストール（V4 系をインストール）  
     `> npm install prisma@4.16.2 --save-dev`
     ※アンインストール
     `> npm uninstall prisma @prisma/client`
  1. 接続設定を初期化  
     `> npx prisma init --datasource-provider sqlite`
  1. データモデルを定義
     schema.prisma
     ```
     model reviews {
       id        String   @id
       title     String
       author    String
       price     Int
       publisher String
       published String
       image     String
       read      DateTime @default(now())
       memo      String
     }
     ```
  1. データベースを作成  
     `> npx prisma db push`
  1. データベースの内容を確認  
     `> npx prisma studio`

- クライアントの準備

  1. クライアントオブジェクトを準備（V4 系をインストール）  
     `> npm install @prisma/client@4.16.2`
  1. クライアントを生成  
      `> npx prisma generate`
     prisma.ts 作成

- アプリの実装
  1. 依存関係をインストール（PostCSS + autoprefixer）  
     `> npm install autoprefixer postcss`
