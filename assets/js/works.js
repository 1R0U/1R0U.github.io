// 作品データ。ここを書き換えればサイトに反映されます。
// 並び順 = サイトでの表示順
// image: カード画像（assets/img/works/）。無い場合は art の図柄を表示
// repo: 公開リポジトリのURL。private の場合は null にして private: true
window.WORKS = [
  {
    id: "ouchi-guild",
    title: "おうちギルド",
    kana: "OUCHI GUILD",
    tagline: "家族のクエストで、ゴルをかせごう。",
    period: "2026.07 – 2026.12",
    year: 2026,
    kind: ["app"],
    team: "team",
    status: "Web版 / PWA 開発中",
    featured: true,
    image: "assets/img/works/ouchi-guild.webp",
    art: "guild",
    color: "#FFC83D",
    summary:
      "家事やお手伝いを「クエスト」にして、家族だけの通貨「ゴル」で報酬を払う家族向けアプリ。貯金・ローン・利息を家の中で体験できる、生きた金融教育ツール。",
    points: [
      "子どもは3Dの「我が家タウン」を歩き、建物に入って各機能へ。季節で町の見た目が変わる",
      "クエスト登録 → 受注 → 完了申請 → 親が承認 → ギルド金庫から報酬、の経済ループ",
      "ゴルの移動は Postgres の RPC で台帳に記録し、冪等キーで二重計上を防止。RLSで家庭ごとに分離",
      "同じコードを react-native-web で Web にも出し、PWA・Web Push に対応",
      "リポジトリのオーナーとして、Issueテンプレート・ブランチ規約・用語集などチーム開発の土台を整備"
    ],
    role: "オーナー / チーム開発の基盤づくり・ドメイン設計・機能実装",
    tech: ["Expo", "React Native", "TypeScript", "Supabase", "Babylon.js", "Zustand", "NativeWind", "Cloudflare Pages"],
    repo: null,
    private: true
  },
  {
    id: "saving-girlfriend",
    title: "Saving Girlfriend",
    kana: "セービング・ガールフレンド",
    tagline: "家計簿をつけると、彼女が喜ぶ。",
    period: "2025.06 – 2026.09",
    year: 2025,
    kind: ["app"],
    team: "team",
    status: "長期チーム開発",
    featured: false,
    image: "assets/img/works/saving-girlfriend.webp",
    art: "heart",
    color: "#FF7AB6",
    summary:
      "家計簿と彼女を組み合わせたアプリ。収支を入力すると彼女との会話やストーリーが進む。続けたくなる家計簿を目指した、1年以上続いているチームプロダクト。",
    points: [
      "キャラクター選択画面・ストーリー枠・ナビゲーションなどUIを担当",
      "ミッション判定、好感度のログイン日数キャップをキャラごとに算出する仕組み",
      "通知スロットのレース条件・日跨ぎ不具合など、通知まわりのバグ修正",
      "レビュアーへのポイント付与と Discord /claim コマンドで、レビュー文化を仕組み化",
      "Flutter SDK のメジャーアップグレード対応"
    ],
    role: "Flutter 実装（UI・ゲームロジック・通知）/ 開発体験の改善",
    tech: ["Flutter", "Riverpod", "go_router", "Drift", "Firebase", "Supabase"],
    repo: null,
    private: true
  },
  {
    id: "dictator",
    title: "欲望国家シム",
    kana: "DESIRE NATION SIM",
    tagline: "独裁者になって、欲望を宣言しろ。",
    period: "2026.08 – 2026.12",
    year: 2026,
    kind: ["game"],
    team: "team",
    status: "ブラウザで遊べる",
    featured: true,
    image: "assets/img/works/dictator.webp",
    art: "nation",
    color: "#FF4D3D",
    summary:
      "独裁者として欲望を宣言し、国の変化をニュースで見届ける国家運営風の自己診断ゲーム。初日から2XXX年まで最大10の節目を進み、滅亡か、繁栄か。",
    points: [
      "宣言をAIが判定し、支配・我欲・変革・威信・狂気の5軸に配点。国家指標とは別に推移",
      "AIが使えない環境でもキーワード配点と定型ニュースで最後まで遊べるフォールバック設計",
      "節目レポートの読み上げ機能、主要導線への効果音、タップエフェクトを実装",
      "崩壊エンディングと人物診断の図鑑を追加",
      "Web対応：レスポンシブレイアウト基盤と react-native-web 移行時の警告対応"
    ],
    role: "オーナー / 演出・サウンド・図鑑・Web対応",
    tech: ["Next.js", "React", "react-native-web", "Supabase Edge Functions", "Claude API"],
    repo: "https://github.com/1R0U/Dictator",
    private: false
  },
  {
    id: "roomscan",
    title: "roomscan_dungeons",
    kana: "ルームスキャン・ダンジョンズ",
    tagline: "自分の部屋が、ダンジョンになる。",
    period: "2026.12 –",
    year: 2026,
    kind: ["game"],
    team: "solo",
    status: "開発中 / 技育展2027 出展予定",
    featured: true,
    image: "assets/img/works/roomscan.webp",
    art: "dungeon",
    color: "#7CFFB2",
    summary:
      "部屋の中心でスマホを一回転させるだけで、間取りとモンスターを自動生成。その部屋が自分のダンジョンになり、他のプレイヤーが非同期で攻め込んでくる対戦ゲーム。",
    points: [
      "パノラマ1枚から間取りを推定し、大型家具は地形、小物はモンスターに変換",
      "現実で机を動かすとダンジョンの通路が変わる。防衛力は散らかり具合に対してU字カーブ",
      "コアロジックを Rust で書き、Flutter から FFI で呼び出し。サーバーと同じコードを共有",
      "戦闘は固定小数点演算で決定論を保証し、サーバー権威で結果を照合。リプレイは入力だけ保存",
      "推論は ONNX Runtime で端末内完結。家具検出モデルは自前データセットで微調整"
    ],
    role: "企画・設計・実装すべて（個人開発）",
    tech: ["Flutter", "Rust", "flutter_rust_bridge", "ONNX Runtime", "Python", "YOLO / RT-DETR"],
    repo: null,
    private: true
  },
  {
    id: "vibe-code",
    title: "Vibe Code",
    kana: "バイブコード",
    tagline: "QRコードを、振動でやる。",
    period: "2026.06",
    year: 2026,
    kind: ["app", "hackathon"],
    team: "team",
    status: "ハッカソン作品",
    featured: false,
    image: "assets/img/works/vibe-code.webp",
    art: "vibe",
    color: "#4DE1FF",
    summary:
      "スマホの振動でURLを送るプロダクト。人間が楽譜を見て「短・長」ボタンで演奏すると、スマホが振動し、PCがそれを聞き取ってサイトを開く。テーマは「技術の無駄遣い」。",
    points: [
      "URL本体ではなく 0〜255 の id だけを振動に乗せ、受信側がDBからURLを引く設計",
      "飛んでくるノーツを叩くリズムゲームモードを担当（Perfect / Good / Miss 判定）",
      "判定エフェクト・オシロスコープ風UI・3カウントダウンなど演出を全面改善",
      "GOOD 判定時の振動タイミングを予定時刻に合わせるなど、体感の細部を調整"
    ],
    role: "送信側アプリ：リズムゲーム・演出・振動制御",
    tech: ["Flutter", "Dart", "Supabase", "Vibration API"],
    repo: "https://github.com/shiomizu0620/vibe_code_sender",
    private: false
  },
  {
    id: "ddd",
    title: "DDD",
    kana: "Dopamine Driven Development",
    tagline: "スワイプで仕様を決めて、AIがPRを出す。",
    period: "2026.05 – 2026.10",
    year: 2026,
    kind: ["app", "hackathon"],
    team: "team",
    status: "ハッカソン作品",
    featured: false,
    image: "assets/img/works/ddd.webp",
    art: "swipe",
    color: "#B48CFF",
    summary:
      "スマホでフィーチャーカードを左右にスワイプして仕様を決めると、VS Code 拡張がAIでコードを生成して GitHub に PR を作る。ドーパミン駆動の開発体験。",
    points: [
      "モバイルアプリ（Cue Deck）を担当：スワイプ画面・履歴・設定画面",
      "スワイプ時の効果音、ビデオオーバーレイ、音声ループ再生で「気持ちよさ」を演出",
      "送信を500ms遅らせて「戻る」でキャンセルできるようにするなど操作感を調整",
      "VS Code 拡張（Builder Cortex）と WebSocket でリアルタイム連携"
    ],
    role: "Flutter モバイルアプリ・サウンド演出",
    tech: ["Flutter", "TypeScript", "VS Code Extension API", "WebSocket", "PGlite"],
    repo: "https://github.com/nicest414/DDD_Hackathon",
    private: false
  },
  {
    id: "kazenagare",
    title: "風流",
    kana: "Kazenagare",
    tagline: "声を、和の情景へ溶かす。",
    period: "2026.03 – 2026.04",
    year: 2026,
    kind: ["app", "game"],
    team: "team",
    status: "チーム開発",
    featured: false,
    image: "assets/img/works/kazenagare.webp",
    art: "wind",
    color: "#8FA8FF",
    summary:
      "声を録音して庭に置くと、和の情景の中で鳴り響く音声入力ベースのインタラクティブWebアプリ。自分の庭をつくってQRで共有できる。",
    points: [
      "Flutter 版プロトタイプで、当たり判定・座標系・図鑑を実装",
      "Web版で庭一覧UI、ローディング処理、他ユーザーの庭まわりを担当",
      "モバイルで動画が再生されない問題、ゲスト機能のバグを修正",
      "背景処理の効率化、オブジェクトの追加"
    ],
    role: "プロトタイプ実装・庭UI・不具合修正",
    tech: ["Next.js", "React", "p5.js", "Supabase", "Tailwind CSS", "Flutter"],
    repo: "https://github.com/shiomizu0620/kazenagare",
    private: false
  },
  {
    id: "san",
    title: "真経衰弱",
    kana: "san",
    tagline: "いつもと違う、神経衰弱。",
    period: "2026.02 – 2026.05",
    year: 2026,
    kind: ["game"],
    team: "team",
    status: "完成",
    featured: false,
    image: "assets/img/works/san.webp",
    art: "cards",
    color: "#FFE066",
    summary:
      "神経衰弱をベースに、得点の入り方を変え、カードを揃えたときに効果が発動するようにしたカードゲーム。オンラインの部屋で友達と対戦できる。",
    points: [
      "ゲームロジック・カード効果・画面の大部分を実装（2人チーム）",
      "Cloud Firestore でオンライン対戦の部屋をリアルタイム同期",
      "Flutter Web でビルドし Firebase Hosting に配置"
    ],
    role: "メイン開発",
    tech: ["Flutter", "Dart", "Cloud Firestore", "Firebase Hosting"],
    repo: "https://github.com/1R0U/san",
    private: false
  },
  {
    id: "gafa",
    title: "GaFa",
    kana: "Pose Duel / 画像認識ファイターズ",
    tagline: "Webカメラの前で、本当に殴れ。",
    period: "2025.08 – 2025.10",
    year: 2025,
    kind: ["game"],
    team: "team",
    status: "プロトタイプ / チーム開発",
    featured: false,
    image: "assets/img/works/gafa.webp",
    art: "pose",
    color: "#5EFFD8",
    summary:
      "Webカメラに映った自分のポーズでキャラを操作する対戦ゲーム。パンチ・キック・ガードを姿勢推定で判定し、WebSocket でブラウザへリアルタイム配信する。",
    points: [
      "MediaPipe で骨格を推定し、PUNCH / KICK / GUARD を判定",
      "画面遷移・ホーム画面・BGM を担当",
      "Flask + WebSocket で30FPS目安のポーズ配信"
    ],
    role: "画面遷移・ホーム・BGM",
    tech: ["Python", "Flask", "MediaPipe", "OpenCV", "p5.js", "Docker"],
    repo: "https://github.com/nicest414/GaFa",
    private: false
  }
];

window.SKILLS = [
  { group: "Mobile", items: ["Flutter", "Dart", "React Native", "Expo", "Riverpod"] },
  { group: "Web", items: ["TypeScript", "Next.js", "React", "react-native-web", "p5.js", "Tailwind CSS"] },
  { group: "Backend", items: ["Supabase", "PostgreSQL / RLS", "Firebase", "Cloudflare Pages", "Flask"] },
  { group: "Systems / ML", items: ["Rust", "FFI", "ONNX Runtime", "Python", "MediaPipe"] },
  { group: "AI", items: ["Claude API", "Claude Code"] },
  { group: "Team", items: ["GitHub Flow", "Issue 駆動", "GitHub Actions", "コードレビュー"] }
];
