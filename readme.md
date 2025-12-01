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

## 2. Next アプリの作成

### 2-1. 前準備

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

  - Prisma の注意点

    - Prisma v5 では内部エンジンの型が "client" に変わり、クライアント初期化時に 必ず adapter または accelerateUrl を指定する必要がある。
      ```
      const prisma = new PrismaClient({
        accelerateUrl: process.env.PRISMA_ACCELERATE_URL!,
        log: ['query'],
      });
      ```
    - SQLite を Prisma v5 で使う方法

      ```
      // schema.prisma
      datasource db {
        provider = "sqlite"
        url      = env("DATABASE_URL")
      }

      generator client {
        provider = "prisma-client-js"
      }
      ```

      ```
      // .env
      DATABASE_URL="file:./dev.db"
      ```

      SQLite の場合は @prisma/adapter-sqlite をインストール
      ※Prisma CLI と Client が既に入っている前提
      `> npm install @prisma/adapter-sqlite`

      クライアント初期化 Prisma v5 では adapter を指定

      ```
      // prisma.ts
      import { PrismaClient } from '@prisma/client';
      import { PrismaSQLite } from '@prisma/adapter-sqlite';

      const adapter = new PrismaSQLite(process.env.DATABASE_URL!);
      const prisma = new PrismaClient({ adapter });
      ```

- クライアントの準備

  1. クライアントオブジェクトを準備（V4 系をインストール）  
     `> npm install @prisma/client@4.16.2`
  1. クライアントを生成  
      `> npx prisma generate`  
     prisma.ts 作成

- アプリの実装
  1. 依存関係をインストール（PostCSS + autoprefixer）  
     `> npm install autoprefixer postcss`

### 2-2. Next 構成

- 📄 `page.tsx` の役割

  - **そのルートに対応するコンテンツ本体を定義するファイル**
  - 例: `/books` にアクセスしたときに表示するページの中身
  - ページごとに異なる UI やデータ取得処理を書く場所
  - **ルーティングの終着点**として「この URL に来たらこのページを表示する」という責務を持つ
  - **`page.tsx` は必須**
    → そのディレクトリが「ルート」として機能するためには `page.tsx` が必要です。
    例: `/books/page.tsx` があれば `/books` にアクセスできます。

- 🗂️ `layout.tsx` の役割

  - **そのルート配下に共通して適用される UI を定義するファイル**
  - 例: `/books/\*` 配下のすべてのページに共通するヘッダーや検索フォーム、ナビゲーションバーなど
  - 子ページ (`page.tsx`) を `children` として受け取り、共通の枠組みの中に埋め込む
  - 再利用性と一貫性を担保するための仕組み
  - **`layout.tsx` は任意**
    → そのディレクトリ配下のページに共通の UI を持たせたい場合にだけ作ります。
    例: `/books/layout.tsx` を置くと `/books/*` 配下のすべてのページに共通レイアウトが適用されます。
    置かない場合は親ディレクトリのレイアウトが適用されます。

- 'use client'
  ディレクティブを付与することで、コンポーネントをクライアント側で実行することが可能です。
  このようなコンポーネントのことを、**クライアントコンポーネント**と呼びます。
  Next では、サーバーコンポーネントを中心に、必要な個所でクライアントコンポーネントを差し込む方法が基本です。

## 3.
