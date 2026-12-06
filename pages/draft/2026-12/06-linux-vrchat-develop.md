---
layout: NormalPage.tsx
title: Linux でもできる！ VRChat 開発
timestamp: 2026/12/06
---

[vrcc:unity-version]: https://creators.vrchat.com/sdk/upgrade/current-unity-version/
[vrcc:udon]: https://creators.vrchat.com/worlds/udon/
[vrcc:udon-node-graph]: https://creators.vrchat.com/worlds/udon/graph
[vrcc:udonsharp]: https://creators.vrchat.com/worlds/udon/udonsharp

[vrc:official-packages]: https://vrchat.github.io/packages/

[kde:kate]: https://kate-editor.org

<aside class="warn-box"> このコンテンツは書きかけです </aside>

<h1 id="1-beggining"> はじめに </h1>

本稿は Linux で VRChat のワールド・アバター制作を行う際に得たノウハウなどをまとめたものです。<br />
Linux ユーザーだからとワールド制作などを諦めている方々や、マニアックな環境を持っている方々にとって少しでも助けになれば幸いです。

<h1 id="2-udon"> Udon について </h1>

[Udon][vrcc:udon] とは VRChat 上でユーザーがワールドの振る舞いを構築するために提供されているスタックマシンベースのスクリプト環境です。 <br />
ユーザーは [Udon Node Graph][vrcc:udon-node-graph], [UdonSharp (U#)][vrcc:udonsharp] などを利用して Udon を書くことができます。

Udon Node Graph はノードベースのグラフィカルなプログラミング言語で Unreal Engine のブループリントに似ています。

UdonSharp は C# の一部の機能を借りたサブセットであり、OmniSharp を利用することで補完や静的解析を利用することができます。

UdonSharp で使える機能は次の通り

- `using` による UdonSharp 同士のインポート
- `using` による一部のライブラリのインポート
- 名前空間の定義
- UdonSharpBehaviour から派生したスクリプトファイルと同名のクラスの定義
- `static class` によるシングルトン
- `enum` による列挙型の定義
- クラスのプロパティの定義
- クラスのメンバー関数の定義
- `(T) ...` での型キャスト
- `new T(...)`, `new T` でのクラスのインスタンス化
- `new T[]{...}`, `new T[]` での配列のインスタンス化
- `var`, `if`, `switch`, `for`, `foreach`, `while` 文

また、Udon は dotnet の標準ライブラリの一部や Unity の一部、VRChat SDK の一部を呼び出すことができます。

<h2 id="2.1-configure-language-server"> 言語サーバーの設定 </h2>

UdonSharp (U#) は OmniSharp という C# 用の言語サーバーで補完を効かせられるのでインストールしておきましょう。

なお、この LSP はとても重たいので初回の起動から 3 分ほどでようやく補完が効き始めるかと思います。

また、エディタによっては安定して動作しない場合があるので筆者は Udon を書くときは KDE 傘下のコードエディタである [Kate][kde:kate] を利用しています。

<h1 id="3-setup-project"> プロジェクトのセットアップ </h1>

<h2 id="3.1-required-unity-version"> 必要な Unity のバージョンについて </h2>

VRChat が要求する Unity のハージョンは [VRChat Creation : Current Unity Version][vrcc:unity-version] から確認することができます。

2026/12/06 時点では `2022.3.22f1` が推奨されていました。

<h2 id="3.2-setup-your-editor"> Unity とエディタの連携 </h2>

Unity には IDE などに読み込ませるためのプロジェクトファイル一式を生成する機能があり、開発中はこの機能を何度も呼び出すことになります。<br />
そして、この機能を利用するうえで Unity のプロジェクト設定からエディタの実行ファイルへのパスを設定することになるのですが、ひとつ厄介な点があります。

Unity は Rider などの IDE が指定された場合のみに生成ボタンを表示するので、正直者の Vimmer や Emacs ユーザーなどは泣き寝入りをすることになります。<br />
しかし、この機能は Unity のみに依存しているので Rider がなくても実行することができます。

それではエディタ選択の自由を守るために Unity の目を欺きましょう。

好きなエディタを開く Bash スクリプトを `rider.sh` という名前で用意します。 <br />
Helix Editor であればこの通り、vim や emacs、Kate でも似たように指定してあげれば動くかと思います。

```bash
#!/usr/bin/bash

hx "$@"
```

あとは実行権限をつけて Unity の上部にある `Edit` から `Preferences...` -> `Analysis` -> `External Tools` の `External Script Editor` -> `Browse` から設定します。

成功すれば Rider だと認識され、`Regenerate project files` というボタンが表示されるようになります。

また、このボタンはスクリプトファイルを作成するたびに押さないと OmniSharp が新しいスクリプトファイルを正しく認識しないので注意してください。

<h2 id="3.3-manage-vrcsdk"> SDK の管理 </h2>

VRChat Creator Companion は Linux では CLI が過去のバージョンであれば動作するものが [Nuget](https://www.nuget.org/packages/VRChat.VPM.CLI/) に公開されていますが、<br />
いろいろと面倒なので今回は SDK は Unity の Package Manager からインストールします。

VRChat の SDK 用のパッケージ管理ツールをプロジェクトにインストールするために公式のテンプレートから bootstrap を拝借します。

Unity 上部のメニューの右端から `Window` -> `Package Manager` -> `+` -> `Add package from Git URL...` で以下の URL を入力することでインストールできます。

```text
git+https://github.com/vrchat-community/template-package.git?path=/Packages/com.vrchat.core.bootstrap
```

インストールが完了したら Unity のファイルマネージャーを右クリックし、`Open Containing Folder` からプロジェクトのルートディレクトリを開き、<br />
`Packages/vpm.manifest.json` の `dependencies` に次のように欲しい SDK を指定します。

- ワールド制作での設定例

    ```json
    "dependencies": {
      "com.vrchat.base": {
        "version": "3.x.x"
      },
      "com.vrchat.worlds": {
        "version": "3.x.x"
      }
    }
    ```

- アバター制作での設定例

    ```json
    "dependencies": {
      "com.vrchat.base": {
        "version": "3.x.x"
      },
      "com.vrchat.avatars": {
        "version": "3.x.x"
      }
    }
    ```

形式は TypeScript で表すと次のようになっています。
```ts
type DependenciesField = {
  [ package_name: string ]: {
    version: `${number | "x"}.${number | "x"}.${number | "x"}`
  }
}
```

指定したパッケージのインストールは `VRChat SDK` -> `Package Resolver` の `Resolve All` ボタンで行えます。

また、[VRChat Official Packages][vrc:official-packages] によると以下のパッケージが利用できるようです。

<dl>
<dt>

`com.vrchat.base`
</dt>
<dd> VRChat の SDK のコアな部分 </dd>
<dt>

`com.vrchat.worlds`
</dt>
<dd> ワールド用の SDK ・ Udon 同梱 </dd>
<dt>

`com.vrchat.avatars`
</dt>
<dd> アバター用の SDK </dd>
</dl>

# テストプレイの準備
